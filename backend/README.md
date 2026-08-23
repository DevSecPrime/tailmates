<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
  <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
    <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>

# Tailmates Backend

## Description

Tailmates is a comprehensive backend system built with the NestJS framework, designed to support a pet care and behavior tracking platform. The API provides endpoints for user management, authentication, animal behavior tracking, app version control, and administrative functions.

## Table of Contents
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Project Setup](#project-setup)
- [Compile and Run the Project](#compile-and-run-the-project)
- [Run Tests](#run-tests)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Resources](#resources)
- [Support](#support)
- [Stay in Touch](#stay-in-touch)
- [License](#license)

## Project Structure

The backend follows a modular architecture with clear separation of concerns. For a detailed breakdown, see [BACKEND_STRUCTURE.md](BACKEND_STRUCTURE.md).

### Main Modules

1. **AppModule** - Root module configuring global services
2. **ApiModule** - Core user-facing APIs:
   - User Management (profiles, updates, deletion)
   - Authentication (login, social login, verification)
   - Token Management (access/refresh tokens)
   - Device Token Management (push notifications)
   - App Version Control
   - Animal Behavior Categories & Sub-categories
3. **AdminModule** - Administrative interface:
   - Admin User Management
   - Full CRUD for Animal Behavior Categories
   - Full CRUD for Animal Behavior Sub-categories

### Key Directories
- `src/api/` - Main API functionality
- `src/admin/` - Administrative features
- `src/database/` - Database configuration and seeds
- `src/helpers/` - Utility helpers (exception filtering, bcrypt, date formatting, etc.)
- `src/decorators/` - Custom decorators (headers, auth-user, roles)
- `src/passport/` - Authentication strategies and guards
- `src/views/` - Server-side rendered views (EJS templates)
- `src/i18n/` - Internationalization files
- `src/socialite/` - Social login implementations (Apple, Google)

## Key Features

- **Modular Architecture**: Clean separation using NestJS modules
- **JWT Authentication**: Secure access/refresh token mechanism
- **Role-Based Access Control**: Fine-grained permissions with custom guards and decorators
- **Internationalization**: Full i18n support usingnestjs-i18n
- **API Documentation**: Auto-generated Swagger docs at `/api/documentation`
- **Email Support**: Integrated with Nodemailer using EJS templates
- **File Upload**: Secure file handling utilities
- **Social Login**: Apple and Google OAuth integration
- **Comprehensive Error Handling**: Global exception filter
- **Input Validation**: DTO-based validation with class-validator
- **CORS Support**: Configurable Cross-Origin Resource Sharing
- **Session Management**: Secure session handling
- **Environment Configuration**: Dotenv-based configuration management

## Project Setup

```bash
# Install dependencies
$ npm install

# Copy environment template and configure
$ cp .env.example .env
# Edit .env with your configuration values

# Run database migrations (if applicable)
# Seed initial data
$ npm run seed
```

## Compile and Run the Project

```bash
# Development mode
$ npm run start:dev

# Production mode
$ npm run start:prod

# Watch mode (for development)
$ npm run start:debug

# Production build
$ npm run build
```

## Run Tests

```bash
# Unit tests
$ npm run test

# End-to-end tests
$ npm run test:e2e

# Test coverage
$ npm run test:cov
```

## API Documentation

Once the application is running, access the interactive API documentation at:
- **URL**: http://localhost:3080/api/documentation
- **Authentication**: Basic Auth (credentials from SWAGGER_USERNAME and SWAGGER_PASSWORD in .env)
- **Features**: 
  - Interactive API explorer
  - Try-it-out functionality
  - Detailed endpoint descriptions
  - Request/response examples
  - Authentication token management

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in Touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

---

**Note for Developers**: For a detailed explanation of the backend architecture, module relationships, and file organization, please refer to [BACKEND_STRUCTURE.md](BACKEND_STRUCTURE.md). This document provides comprehensive insights into how the Tailmates backend is structured and how different components interact with each other.