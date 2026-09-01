# Tailmates Backend Project Rules & Conventions

This project follows strict modular structure, enum conventions, and API architecture rules.
Detailed rules are defined in [.agents/rules/development_guidelines.md](file:///Users/aryan.uniqual/Sites/tailmates/backend/.agents/rules/development_guidelines.md).

## Quick Summary for AI Agents

1. **Folder Structure**:
   - User APIs: `src/api/<module-name>/`
   - Admin APIs: `src/admin/<module-name>/`
   - Inside feature folder: `dto/` for DTOs, `entities/` for TypeORM Entities, `<module>.controller.ts`, `<module>.service.ts`, `<module>.module.ts`.

2. **Enums & Constants**:
   - Always place domain enums in `src/constants/<domain>.constant.ts`.
   - Name enums in `PascalCase` and keys in `UPPER_SNAKE_CASE`.

3. **API Architecture**:
   - Use NestJS decorators: `@Controller('api/v1/<feature>')` or `@Controller('admin/<feature>')`.
   - Complete Swagger documentation (`@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiBearerAuth`).
   - Validate DTOs with `class-validator` and `ValidationPipe`.
   - Protect routes with `@UseGuards(JwtAuthGuard, RolesGuard)` and `@Roles()`.
