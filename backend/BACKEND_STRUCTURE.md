# Tailmates Backend Structure

This document outlines the backend architecture and structure of the Tailmates application, built with NestJS.

## Table of Contents
- [Project Overview](#project-overview)
- [Module Structure](#module-structure)
- [Key Components](#key-components)
- [Configuration](#configuration)
- [Database](#database)
- [Authentication & Authorization](#authentication--authorization)
- [Internationalization](#internationalization)
- [API Documentation](#api-documentation)
- [File Structure](#file-structure)

## Project Overview

The Tailmates backend is a NestJS application that provides RESTful APIs for the Tailmates platform. It follows NestJS best practices with a modular architecture, separating concerns into distinct modules for different functionalities.

## Module Structure

The application is organized into the following main modules:

### 1. **AppModule** (`src/app.module.ts`)
The root module that imports and configures:
- **TypeORM**: Database connection configuration
- **ConfigModule**: Global configuration management
- **MailerModule**: Email sending capabilities
- **I18nModule**: Internationalization support
- **ApiModule**: Core API functionality
- **AdminModule**: Administrative features

### 2. **ApiModule** (`src/api/api.module.ts`)
Handles core user-facing APIs including:
- **AppVersionModule**: Version checking functionality
- **UserModule**: User management (profiles, updates, deletion)
- **AccessTokenModule**: Access token management
- **RefreshTokenModule**: Refresh token handling
- **AuthModule**: Authentication (login, social login, verification)
- **DeviceTokenModule**: Device token management for push notifications
- **AnimalBehaviourCategoryModule**: Animal behavior categories (admin-facing but in API)
- **AnimalBehaviourSubCategoryModule**: Animal behavior sub-categories (admin-facing but in API)

### 3. **AdminModule** (`src/admin/admin.module.ts`)
Dedicated administrative interface including:
- **AdminController/AdminService**: Admin authentication and user management
- **AnimalBehaviourCategoryModule**: Full CRUD for animal behavior categories
- **AnimalBehaviourSubCategoryModule**: Full CRUD for animal behavior sub-categories
- **UserModule**: Admin user management

## Key Components

### Controllers
Handle HTTP requests and responses:
- Located in each module's directory (e.g., `src/api/user/user.controller.ts`)
- Decorated with `@Controller()` to define route prefixes
- Contain endpoint methods decorated with HTTP verb decorators (`@Get()`, `@Post()`, etc.)

### Services
Contain business logic:
- Located alongside controllers (e.g., `src/api/user/user.service.ts`)
- Decorated with `@Injectable()`
- Handle data processing, validation, and interaction with repositories/entities

### Entities/DTOs
- **Entities**: TypeORM entities defining database structure (in `*/entities/` directories)
- **DTOs**: Data Transfer Objects for validation (in `*/dto/` directories)
- **Interfaces**: TypeScript interfaces for additional type safety

### Guards & Strategies
- **Auth Guards**: JWT authentication (`src/passport/jwt-auth.guard.ts`)
- **Role Guards**: Authorization based on user roles (`src/passport/roles.guard.ts`)
- **JWT Strategy**: Token validation strategy (`src/passport/jwt.strategy.ts`)

### Helpers
Utility functions:
- `src/helpers/`: Contains reusable helpers like:
  - `all-exception-filter.helper.ts`: Global exception handling
  - `bcrypt.helper.ts`: Password hashing utilities
  - `date-formatter.helper.ts`: Date formatting utilities
  - `file-upload.helper.ts`: File upload handling
  - `utils.helper.ts`: General utility functions

### Decorators
Custom decorators:
- `src/decorators/`: 
  - `app-headers.decorator.ts`: Adds standard headers to responses
  - `auth-user.decorator.ts`: Injects authenticated user into handlers
  - `roles.decorator.ts`: Role-based access control decorator

### Views
Server-side rendered views:
- `src/views/`: EJS templates for:
  - Email templates (`src/views/emails/`)
  - Web pages (`src/views/pages/`)
  - API documentation views (`src/views/api/`)

### Socialite
Social login integrations:
- `src/socialite/`: Apple and Google socialite implementations

## Configuration

### Environment Variables
Managed through `.env` file with `.env.example` as template:
- Database connection settings
- Mail server configuration
- JWT secrets
- CORS domains
- SSL certificate paths (for HTTPS)
- API version and URL
- Swagger credentials
- App key for sessions

### Configuration Service
Uses NestJS `ConfigService` via `@nestjs/config` for type-safe configuration access.

## Database

### TypeORM Configuration
- Defined in `src/database/data-source.ts`
- Uses entities from all modules automatically discovered
- Supports migrations and seeds

### Seed Data
Initial data population in `src/database/seeds/`:
- `create-admin.seed.ts`: Initial admin user
- `create-animal-behaviour-category.seed.ts`: Default behavior categories
- `create-animal-behaviour-sub-category.seed.ts`: Default behavior sub-categories
- `create-app-version.seed.ts`: Initial app version

### Entity Relationships
Key relationships include:
- User has many Improvement records
- User has many AccessToken and RefreshToken records
- User has many DeviceToken records
- AnimalBehaviourCategory has many AnimalBehaviourSubCategory

## Authentication & Authorization

### JWT-Based Auth
- Access tokens for API authentication
- Refresh tokens for token renewal
- Passwords hashed using bcrypt
- Session management via express-session

### Role-Based Access Control
- Roles defined in user entity
- `@Roles()` decorator for endpoint protection
- `RolesGuard` checks user roles against required roles

### Social Login
- Apple and Google OAuth support
- Handled through socialite services in `src/socialite/`

## Internationalization

### i18n Setup
- Configured via `nestjs-i18n` in `AppModule`
- Translation files in `src/i18n/en/`:
  - `translate.json`: General translations
  - `validation.json`: Validation message translations
  - `exception.json`: Exception message translations
  - `email.json`: Email template translations
- Dynamically generated types in `src/generated/i18n.generated.ts`

### Usage
- Automatic language detection via `Accept-Language` header
- Custom header resolver for language override
- Validation pipes with automatic translation

## API Documentation

### Swagger/OpenAPI
- Configured in `main.ts`
- Accessible at `/api/documentation` with basic auth
- Credentials from `SWAGGER_USERNAME` and `SWAGGER_PASSWORD` env vars
- Bearer token authentication supported
- Custom branding with app favicon and title

## File Structure Summary

```
backend/
├── src/
│   ├── admin/                  # Admin module
│   │   ├── admin.controller.ts
│   │   ├── admin.module.ts
│   │   ├── admin.service.ts
│   │   ├── dto/                # Admin DTOs
│   │   ├── user/               # Admin user management
│   │   └── animal-behaviour-*  # Behavior category modules
│   │
│   ├── api/                    # Main API module
│   │   ├── api.controller.ts
│   │   ├── api.module.ts
│   │   ├── api.service.ts
│   │   ├── access-token/       # Access token management
│   │   ├── auth/               # Authentication
│   │   ├── device-token/       # Device token management
│   │   ├── refresh-token/      # Refresh token management
│   │   ├── user/               # User management
│   │   ├── app-version/        # Version checking
│   │   └── animal-behaviour-*  # Behavior categories (API accessible)
│   │
│   ├── config/                 # Configuration files
│   │   └── app.config.ts
│   │
│   ├── constants/              # Application constants
│   │   ├── app.constant.ts
│   │   ├── swagger.constant.ts
│   │   └── user.constant.ts
│   │
│   ├── database/               # Database configuration
│   │   ├── data-source.ts
│   │   └── seeds/              # Database seed files
│   │
│   ├── decorators/             # Custom decorators
│   │   ├── app-headers.decorator.ts
│   │   ├── auth-user.decorator.ts
│   │   └── roles.decorator.ts
│   │
│   ├── generated/              # Auto-generated files
│   │   └── i18n.generated.ts
│   │
│   ├── helpers/                # Utility helpers
│   │   ├── all-exception-filter.helper.ts
│   │   ├── bcrypt.helper.ts
│   │   ├── date-formatter.helper.ts
│   │   ├── file-upload.helper.ts
│   │   ├── generate-i18n.helper.ts
│   │   └── utils.helper.ts
│   │
│   ├── i18n/                   # Internationalization files
│   │   ├── en/                 # English translations
│   │   └── i18n.d.ts
│   │
│   ├── interfaces/             # TypeScript interfaces
│   │   └── jwt-payload.interface.ts
│   │
│   ├── main.ts                 # Application entry point
│   │
│   ├── passport/               # Authentication strategies
│   │   ├── jwt-auth.guard.ts
│   │   ├── jwt.strategy.ts
│   │   └── roles.guard.ts
│   │
│   ├── resources/              # Resource files
│   │   └── auth-token.resource.ts
│   │
│   ├── socialite/              # Social login implementations
│   │   ├── apple.socialite.ts
│   │   └── google.socialite.ts
│   │
│   └── views/                  # Server-side views
│       ├── api/                # API documentation views
│       ├── emails/             # Email templates
│       └── pages/              # Web page templates
│
├── public/                     # Static assets
│   └── images/
│
├── test/                       # Test files
│
├── .env                        # Environment variables
├── .env.example                # Environment template
├── README.md                   # Project documentation
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── nest-cli.json               # NestJS CLI configuration
```

## Development Commands

```bash
# Install dependencies
npm install

# Development mode
npm run start:dev

# Production mode
npm run start:prod

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Generate API documentation
Access at http://localhost:3080/api/documentation (after starting server)
```

## Security Features

1. **Authentication**: JWT-based with access/refresh token rotation
2. **Authorization**: Role-based access control with custom decorators and guards
3. **Data Validation**: DTO validation with class-validator and nesting-i18n
4. **Password Security**: bcrypt hashing for password storage
5. **CORS**: Configurable CORS origins with credentials support
6. **Helmet**: Implicit through NestJS (can be enhanced)
7. **Rate Limiting**: Can be added via NestJS throttler
8. **Input Sanitization**: Validation pipes prevent injection attacks
9. **Session Management**: Secure session handling with express-session
10. **Environment Protection**: Sensitive data kept in environment variables

This structure provides a scalable, maintainable backend that follows NestJS conventions while implementing all necessary features for the Tailmates platform.