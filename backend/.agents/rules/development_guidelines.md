---
description: Strict coding guidelines, folder structure, enum conventions, and API architecture rules for Tailmates Backend
---

# Tailmates Backend Development Rules & Guidelines

Whenever generating code, adding new features, creating endpoints, or refactoring existing modules in this project, **ALWAYS** adhere strictly to the rules, folder structures, enum conventions, and API patterns detailed below.

---

## 1. Directory & Folder Structure Rules

The project follows a modular NestJS architecture split into `api` (user-facing), `admin` (admin panel APIs), and shared core modules under `src/`.

### 1.1 Feature / Module Folder Layout
Every feature module must be encapsulated in its own directory under `src/api/<module-name>/` or `src/admin/<module-name>/`.

```
src/
├── api/                       # User-facing API modules
│   └── <feature-name>/
│       ├── dto/               # Data Transfer Objects
│       │   ├── create-<feature>.dto.ts
│       │   ├── update-<feature>.dto.ts
│       │   └── <action>-<feature>.dto.ts
│       ├── entities/          # TypeORM Database Entities
│       │   └── <feature>.entity.ts
│       ├── <feature-name>.controller.ts   # Route handlers & Swagger annotations
│       ├── <feature-name>.service.ts      # Core business logic & database queries
│       └── <feature-name>.module.ts       # NestJS Module definition
│
├── admin/                     # Admin-panel API modules
│   └── <feature-name>/
│       ├── dto/
│       ├── entities/
│       ├── <feature-name>.controller.ts
│       ├── <feature-name>.service.ts
│       └── <feature-name>.module.ts
│
├── constants/                 # Centralized Enums & App Constants
│   ├── app.constant.ts
│   ├── swagger.constant.ts
│   ├── user.constant.ts
│   └── <domain>.constant.ts
│
├── decorators/                # Custom NestJS Decorators
│   ├── app-headers.decorator.ts
│   ├── auth-user.decorator.ts
│   └── roles.decorator.ts
│
├── database/                  # TypeORM Config & Seeds
│   ├── data-source.ts
│   └── seeds/
│
├── helpers/                   # Reusable Utility Functions
│   ├── all-exception-filter.helper.ts
│   ├── bcrypt.helper.ts
│   ├── date-formatter.helper.ts
│   ├── file-upload.helper.ts
│   └── utils.helper.ts
│
├── interfaces/                # Global TypeScript Interfaces
├── passport/                  # Guards & Auth Strategies
│   ├── jwt-auth.guard.ts
│   ├── jwt.strategy.ts
│   └── roles.guard.ts
└── resources/                 # Response Serializers & Resource Transformers
```

### 1.2 File Naming Conventions
- **Controllers**: `<feature-name>.controller.ts` (kebab-case)
- **Services**: `<feature-name>.service.ts` (kebab-case)
- **Modules**: `<feature-name>.module.ts` (kebab-case)
- **Entities**: `<entity-name>.entity.ts` inside `entities/` folder
- **DTOs**: `<action>-<entity>.dto.ts` inside `dto/` folder
- **Constants/Enums**: `<domain>.constant.ts` in `src/constants/`

---

## 2. Enum & Constants Conventions

### 2.1 Location
- All global and domain enums MUST be defined in `src/constants/<domain>.constant.ts` (e.g., `user.constant.ts`, `app.constant.ts`) or in dedicated constant files when creating new domains.
- Do NOT inline anonymous string unions in DTOs or Entities if the value represents a domain state, role, type, or status. Use explicit TS Enums.

### 2.2 Naming & Structure Rules
- **Enum Type Name**: `PascalCase` and pluralized where applicable (e.g., `UserRoles`, `AdminRoles`, `ProviderTypes`, `DeviceTypes`, `AppVersionsStatus`).
- **Enum Keys**: `UPPER_SNAKE_CASE` or `UPPERCASE` (e.g., `SUPER_ADMIN`, `USER`, `ANDROID`, `IOS`).
- **Enum Values**: Explicit string literals or numeric codes.

#### Example Enum Definition:
```typescript
// src/constants/user.constant.ts
export enum UserRoles {
  USER = 'user',
  ADMIN = 'admin',
  DOCTOR = 'doctor',
  BREEDER = 'breeder',
}

export enum AccountStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BLOCKED = 'blocked',
}
```

---

## 3. API & Controller Architecture Rules

### 3.1 Controller Decorators & Setup
Every controller MUST include:
1. `@ApiTags('<FeatureName>')` for Swagger grouping.
2. `@Controller('api/v1/<feature-name>')` for user APIs, or `@Controller('admin/<feature-name>')` for admin APIs.
3. `@UsePipes(ValidationPipe)` to enforce strict request payload validation.
4. `@AppHeaders()` custom header decorator where applicable.

```typescript
@ApiTags('User Profile')
@Controller('api/v1/user')
@UsePipes(ValidationPipe)
@AppHeaders()
export class UserController {
  constructor(private readonly userService: UserService) {}
}
```

### 3.2 Endpoint Documentation & Response Decorators
- Every endpoint MUST use `@ApiOperation()` with `summary` and detailed `description`.
- Specify explicit `@HttpCode(HttpStatus.<STATUS>)`.
- Include appropriate `@ApiResponse()` or custom response constants (e.g. `UNAUTHORIZE_RESPONSE`).
- Protected endpoints MUST be annotated with `@ApiBearerAuth()`.

### 3.3 Authentication & Role Protection
- Protect endpoints with guards: `@UseGuards(JwtAuthGuard, RolesGuard)`.
- Use the `@Roles(...)` decorator to restrict access to specific roles (e.g. `@Roles(UserRoles.USER, UserRoles.ADMIN)`).
- Inject current authenticated user via custom decorator `@AuthUser() user: User`.

```typescript
@Get('profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoles.USER)
@ApiOperation({
  summary: 'Get user profile',
  description: 'Fetches profile details of the authenticated user.',
})
async getProfile(@AuthUser() user: User) {
  return this.userService.getProfile(user.id);
}
```

---

## 4. DTO & Validation Rules

1. Place all DTO files inside `src/api/<module>/dto/` or `src/admin/<module>/dto/`.
2. Use `class-validator` decorators (`@IsString()`, `@IsEmail()`, `@IsEnum()`, `@IsOptional()`, `@IsNotEmpty()`, etc.) on every field.
3. Use `class-transformer` decorators (`@Type()`, `@Transform()`, `@Expose()`) for data transformations.
4. Annotate DTO properties with `@ApiProperty()` or `@ApiPropertyOptional()` for Swagger UI visibility.

#### Example DTO:
```typescript
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { UserRoles } from 'src/constants/user.constant';

export class UpdateUserRoleDto {
  @ApiProperty({ enum: UserRoles, description: 'Role assigned to the user' })
  @IsEnum(UserRoles)
  @IsNotEmpty()
  role: UserRoles;
}
```

---

## 5. Service & Business Logic Rules

1. Services MUST be decorated with `@Injectable()`.
2. Inject TypeORM repositories via `@InjectRepository(EntityName)`.
3. Separate database querying/data manipulation from controller routing logic.
4. Use `nestjs-i18n` for user-facing validation or exception messages when throwing `BadRequestException`, `NotFoundException`, or `UnauthorizedException`.

---

## 6. Development Prompt Execution Checklist

Whenever fulfilling a feature request or writing backend code, ensure:
- [ ] Module is properly registered in `ApiModule` (`src/api/api.module.ts`) or `AdminModule` (`src/admin/admin.module.ts`).
- [ ] All Enums are located in `src/constants/`.
- [ ] DTOs are in `dto/` and Entities are in `entities/`.
- [ ] Controller has complete `@ApiTags`, `@ApiOperation`, `@ApiResponse`, and validation setup.
- [ ] Authentication & Role guards are applied where required.
