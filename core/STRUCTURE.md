# NestJS API Structure - Quick Reference

## 📁 Folder Structure Overview

```
api/src/
├── main.ts                          # Application entry point
├── app.module.ts                    # Root module
│
├── common/                          # ⚙️ Shared utilities & cross-cutting concerns
│   ├── common.module.ts             # Global module for shared functionality
│   ├── decorators/                  # Custom decorators (@Roles, @CurrentUser, etc.)
│   ├── exceptions/                  # Custom exception classes
│   ├── filters/                     # Exception filters
│   │   ├── http-exception.filter.ts # Global HTTP exception handler
│   │   └── index.ts
│   ├── guards/                      # Route guards (auth, roles, etc.)
│   ├── interceptors/                # Interceptors
│   │   ├── logging.interceptor.ts   # Request/response logging
│   │   └── index.ts
│   ├── pipes/                       # Custom validation pipes
│   └── utils/                       # Utility functions
│
├── config/                          # ⚙️ Configuration management
│   ├── app.config.ts                # App-level config (port, env, cors)
│   └── index.ts
│
├── infrastructure/                  # 🗄️ External services & implementations
│   ├── database/                    # Database clients
│   │   ├── database.service.ts      # Prisma service (singleton pattern)
│   │   ├── database.module.ts       # Database module
│   │   └── index.ts
│   └── providers/                   # External service providers (AWS, Redis, etc.)
│
├── shared/                          # 📦 Shared code across modules
│   ├── constants/                   # App constants
│   │   ├── base.constants.ts        # HTTP_STATUS, ERROR_MESSAGES, etc.
│   │   └── index.ts
│   ├── enums/                       # Enumerations
│   │   ├── health.enum.ts           # HealthStatus, ServiceStatus
│   │   └── index.ts
│   ├── types/                       # Type definitions
│   │   ├── health.types.ts          # HealthCheckResult, SystemInfo
│   │   └── index.ts
│   └── interfaces/                  # TypeScript interfaces
│
└── modules/                         # 🎯 Feature modules (domain-driven design)
    └── health/                      # Health check module (example)
        ├── controllers/             # Route handlers
        │   ├── health.controller.ts # Health endpoints
        │   └── index.ts
        ├── services/                # Business logic
        │   ├── health.service.ts    # Health check logic
        │   ├── health.service.spec.ts
        │   └── index.ts
        ├── dto/                     # Data Transfer Objects
        │   ├── health.dto.ts        # HealthCheckDto, SystemInfoDto
        │   └── index.ts
        ├── health.controller.spec.ts
        └── health.module.ts         # Module definition
```

## 🎯 Key Features

### ✅ Implemented Structure
- **Clean Architecture**: Clear separation of concerns
- **Modular Design**: Feature-based module organization
- **Dependency Injection**: NestJS DI container throughout
- **Type Safety**: Full TypeScript implementation
- **Global Exception Handling**: Centralized error filtering
- **Request Logging**: Automatic request/response logging
- **Health Checks**: Ready-to-use health monitoring
- **Database Integration**: Prisma service with health checks
- **Configuration Management**: Environment-based configuration
- **Shared Types**: Reusable constants, enums, and types
- **Testing**: Example unit tests provided

### 📦 Example Module: Health

The `health` module demonstrates the complete structure:
- **Controller**: HTTP endpoints (`/health`, `/health/info`)
- **Service**: Business logic for health checks
- **DTOs**: Type-safe response objects
- **Tests**: Unit tests for controller and service

## 🚀 Next Steps

### 1. Create Your First Feature Module

```bash
# Create module structure
mkdir -p src/modules/users/{controllers,services,dto,repositories}

# Create files following the pattern:
# - users.controller.ts
# - users.service.ts
# - users.module.ts
# - create-user.dto.ts
# - update-user.dto.ts
# - users.service.spec.ts
# - users.controller.spec.ts
```

### 2. Add Required Dependencies

```bash
# Database (Prisma)
pnpm add @prisma/client
pnpm add -D prisma

# Validation
pnpm add class-validator class-transformer

# OpenAPI/Swagger
pnpm add @nestjs/swagger

# Configuration
pnpm add @nestjs/config
```

### 3. Configure Environment Variables

Create `.env`:
```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3000
DATABASE_URL="postgresql://user:pass@localhost:5432/db"
```

### 4. Set Up Database

```bash
# Initialize Prisma
npx prisma init

# Generate client
npx prisma generate

# Run migrations
npx prisma migrate dev
```

## 📖 Important Notes

### Module Organization
- Each feature = one module
- Modules are independent and loosely coupled
- Use `exports` to share services between modules
- Keep controllers thin - business logic in services

### Naming Conventions
- **Files**: kebab-case (`users.controller.ts`)
- **Classes**: PascalCase with suffix (`UsersController`)
- **Variables/Functions**: camelCase (`getUserById`)
- **Constants**: UPPER_SNAKE_CASE (`HTTP_STATUS`)

### Best Practices
1. Always use DTOs for validation
2. Never expose raw database entities
3. Handle errors at service layer
4. Use guards for authentication/authorization
5. Write tests for all services and controllers
6. Keep modules focused on one domain
7. Use dependency injection for all services

## 📚 Documentation Files

- **ARCHITECTURE.md**: Complete architecture rules and conventions
- **README.md**: Project overview and getting started guide
- **STRUCTURE.md**: This file - quick reference guide

## 🔍 File Examples

See the `modules/health` directory for complete examples of:
- Controller implementation
- Service with business logic
- DTOs with validation
- Module configuration
- Unit tests

## 📞 Support

For detailed rules, see [ARCHITECTURE.md](./ARCHITECTURE.md)
