# NestJS Architecture Rules & Conventions

## Overview

This document defines the architectural rules, folder structure, and conventions for the NestJS API backend. The structure follows **Clean Architecture principles** adapted for NestJS, ensuring scalability, maintainability, and testability.

---

## 📁 Folder Structure

```
core/src/
├── main.ts                    # Application entry point
├── app.module.ts              # Root module
│
├── common/                    # Shared utilities & cross-cutting concerns
│   ├── decorators/           # Custom decorators (@Roles, @CurrentUser, etc.)
│   ├── exceptions/           # Custom exception classes (AppException, etc.)
│   ├── filters/              # Exception filters (HttpExceptionFilter, etc.)
│   ├── guards/               # Route guards (AuthGuard, RolesGuard, etc.)
│   ├── interceptors/         # Interceptors (Logging, Timeout, Transform, etc.)
│   ├── pipes/                # Custom validation pipes (ValidationPipe, ParseIntPipe, etc.)
│   └── utils/                # Utility functions (helpers, formatters, etc.)
│
├── config/                    # Configuration management
│   ├── app.config.ts         # App-level configuration (port, env, cors, etc.)
│   ├── database.config.ts    # Database configuration
│   └── index.ts              # Config exports
│
├── infrastructure/            # External services & implementations
│   ├── database/             # Database clients (Prisma, TypeORM, etc.)
│   │   ├── prisma/           # Prisma schema, client, migrations
│   │   └── prisma.service.ts # Prisma service (singleton pattern)
│   └── providers/            # External service providers (AWS, Redis, etc.)
│
├── shared/                    # Shared code across modules
│   ├── constants/            # App constants (HTTP_STATUS, ERROR_MESSAGES, etc.)
│   │   └── base.constants.ts # Base application constants
│   ├── enums/                # Enumerations (UserRole, HttpStatus, etc.)
│   ├── types/                # Type definitions (DTOs, entities, etc.)
│   └── interfaces/           # TypeScript interfaces
│
└── modules/                   # Feature modules (domain-driven design)
    ├── health/               # Health check module
    │   ├── controllers/      # Route controllers
    │   │   └── health.controller.ts
    │   ├── services/         # Business logic
    │   │   └── health.service.ts
    │   ├── dto/              # Data Transfer Objects
    │   │   ├── health.dto.ts
    │   │   └── index.ts
    │   ├── health.module.ts  # Module definition
    │   └── health.spec.ts    # Module tests
    │
    ├── auth/                 # Authentication module (when needed)
    │   ├── controllers/
    │   ├── services/
    │   ├── strategies/       # Passport strategies
    │   ├── guards/
    │   ├── dto/
    │   └── auth.module.ts
    │
    ├── users/                # Users module (when needed)
    │   ├── controllers/
    │   ├── services/
    │   ├── repositories/     # Data access layer
    │   ├── dto/
    │   └── users.module.ts
    │
    └── [feature]/            # Other feature modules follow same pattern
```

---

## 🏗️ Architectural Principles

### 1. **Separation of Concerns**

Each layer has a specific responsibility:

- **Controllers**: Handle HTTP requests/responses only
- **Services**: Contain business logic
- **Repositories/Infrastructure**: Handle data access
- **DTOs**: Define data structures for input/output

### 2. **Dependency Injection**

- Use NestJS's built-in DI container
- Inject dependencies through constructors
- Use interfaces for better testability
- Prefer `@Injectable()` for services

### 3. **Modular Design**

- Each feature is a self-contained module
- Modules should be loosely coupled
- Use `exports` and `imports` to share functionality
- Follow the **Module Pattern**: one module = one feature/domain

### 4. **Single Responsibility Principle**

- Each class/function should have one reason to change
- Controllers should only handle HTTP concerns
- Services should only contain business logic
- Keep functions small and focused

---

## 📋 Naming Conventions

### Files

- **Controllers**: `*.controller.ts` (e.g., `users.controller.ts`)
- **Services**: `*.service.ts` (e.g., `users.service.ts`)
- **Modules**: `*.module.ts` (e.g., `users.module.ts`)
- **DTOs**: `*.dto.ts` (e.g., `create-user.dto.ts`)
- **Guards**: `*.guard.ts` (e.g., `auth.guard.ts`)
- **Interceptors**: `*.interceptor.ts` (e.g., `logging.interceptor.ts`)
- **Pipes**: `*.pipe.ts` (e.g., `validation.pipe.ts`)
- **Interfaces**: `*.interface.ts` (e.g., `user.repository.interface.ts`)
- **Enums**: `*.enum.ts` (e.g., `user-role.enum.ts`)
- **Constants**: `*.constants.ts` (e.g., `http-status.constants.ts`)
- **Types**: `*.types.ts` (e.g., `api-response.types.ts`)
- **Tests**: `*.spec.ts` (e.g., `users.service.spec.ts`)

### Classes

- **Controllers**: PascalCase + "Controller" suffix (e.g., `UsersController`)
- **Services**: PascalCase + "Service" suffix (e.g., `UsersService`)
- **Guards**: PascalCase + "Guard" suffix (e.g., `AuthGuard`)
- **Interceptors**: PascalCase + "Interceptor" suffix (e.g., `LoggingInterceptor`)
- **Pipes**: PascalCase + "Pipe" suffix (e.g., `ValidationPipe`)
- **DTOs**: PascalCase + "Dto" suffix (e.g., `CreateUserDto`)
- **Interfaces**: PascalCase + "Interface" suffix (e.g., `IUserRepository`)
- **Exceptions**: PascalCase + "Exception" suffix (e.g., `UserNotFoundException`)

### Variables & Functions

- **Variables**: camelCase (e.g., `userName`, `isActive`)
- **Functions**: camelCase with verb prefix (e.g., `getUserById()`, `createUser()`)
- **Private members**: underscore prefix (e.g., `_logger`, `_validate()`)

---

## 🎯 Module Structure Rules

### 1. **Module Definition**

Every module MUST have:

- A dedicated folder in `src/modules/`
- A `*.module.ts` file
- Controllers (if needed)
- Services (if needed)
- DTOs (if needed)
- Tests (`.spec.ts` files)

### 2. **Module Organization**

```typescript
// ✅ GOOD - Clean module structure
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Export for other modules
  imports: [CommonModule], // Import shared modules
})
export class UsersModule {}
```

### 3. **Controller Rules**

- Keep controllers thin - delegate to services
- Use DTOs for input validation
- Use decorators for validation (`@Body()`, `@Query()`, `@Param()`)
- Return consistent response types
- Handle errors at the service layer

```typescript
// ✅ GOOD - Thin controller
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}
```

### 4. **Service Rules**

- Contain all business logic
- Be framework-agnostic (no HTTP concerns)
- Use dependency injection for repositories
- Handle errors appropriately
- Use meaningful method names

```typescript
// ✅ GOOD - Business logic in service
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto): Promise<User> {
    // Business logic here
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      throw new ConflictException('User already exists');
    }

    return this.prisma.user.create({ data: dto });
  }
}
```

---

## 🔒 Common Layer Rules

### Decorators

- Place in `src/common/decorators/`
- Use for reusable metadata (e.g., `@CurrentUser`, `@Roles`)
- Export from `index.ts`

```typescript
// src/common/decorators/current-user.decorator.ts
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
```

### Exception Filters

- Place in `src/common/filters/`
- Use `@Catch()` decorator
- Return consistent error responses
- Log errors appropriately

```typescript
// src/common/filters/http-exception.filter.ts
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ExecutionContext) {
    // Handle and format exceptions
  }
}
```

### Guards

- Place in `src/common/guards/`
- Implement `CanActivate` interface
- Return boolean or Promise<boolean>
- Use for authentication and authorization

```typescript
// src/common/guards/auth.guard.ts
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Guard logic
  }
}
```

### Interceptors

- Place in `src/common/interceptors/`
- Implement `NestInterceptor` interface
- Use for cross-cutting concerns (logging, caching, etc.)

```typescript
// src/common/interceptors/logging.interceptor.ts
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Interceptor logic
  }
}
```

### Pipes

- Place in `src/common/pipes/`
- Implement `PipeTransform` interface
- Use for validation and transformation

```typescript
// src/common/pipes/validation.pipe.ts
@Injectable()
export class ValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    // Validation logic
  }
}
```

---

## 🔧 Configuration Rules

### Configuration Files

- Place in `src/config/`
- Use environment variables for sensitive data
- Validate configuration on startup
- Export typed configuration objects

```typescript
// src/config/app.config.ts
export const appConfig = {
  port: parseInt(process.env.PORT, 10) || 3000,
  env: process.env.NODE_ENV || 'development',
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
  },
} as const;
```

### Environment Variables

- Use `.env` files (never commit `.env`)
- Provide `.env.example` or `.env.template`
- Use `env-var` or `@nestjs/config` for validation
- Document all required environment variables

---

## 🗄️ Infrastructure Rules

### Database

- Place database clients in `src/infrastructure/database/`
- Use singleton pattern for clients
- Provide health check methods
- Abstract database-specific code

```typescript
// src/infrastructure/database/prisma.service.ts
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }
}
```

### External Services

- Place in `src/infrastructure/providers/`
- Use dependency injection
- Implement interfaces for testability
- Handle connection errors gracefully

---

## 📦 Shared Code Rules

### Constants

- Place in `src/shared/constants/`
- Use `const` with `as const` for immutability
- Group related constants
- Export from `index.ts`

```typescript
// src/shared/constants/base.constants.ts
export const APP_NAME = 'NestJS API' as const;
export const APP_VERSION = '1.0.0' as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NOT_FOUND: 404,
} as const;
```

### Enums

- Place in `src/shared/enums/`
- Use for fixed sets of values
- Document each enum value

```typescript
// src/shared/enums/user-role.enum.ts
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}
```

### Types

- Place in `src/shared/types/`
- Use for complex types and interfaces
- Export from `index.ts`

```typescript
// src/shared/types/api-response.types.ts
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ErrorResponse;
}

export interface ErrorResponse {
  message: string;
  statusCode: number;
  details?: unknown;
}
```

---

## ✅ Best Practices

### 1. **Use DTOs for Validation**

```typescript
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsEnum(UserRole)
  role: UserRole;
}
```

### 2. **Return Consistent Responses**

```typescript
// Use a standardized response wrapper
export class ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ErrorResponse;
}
```

### 3. **Use Async/Await**

- Always use `async/await` for asynchronous operations
- Avoid direct Promise chaining unless necessary
- Handle errors with try/catch or async interceptors

### 4. **Error Handling**

- Use built-in NestJS exceptions (`BadRequestException`, `NotFoundException`, etc.)
- Create custom exceptions in `src/common/exceptions/`
- Use exception filters for consistent error responses
- Never expose stack traces in production

### 5. **Testing**

- Write unit tests for services (`.service.spec.ts`)
- Write e2e tests for critical flows
- Mock external dependencies
- Aim for >80% code coverage

### 6. **Documentation**

- Use JSDoc comments for public APIs
- Document complex business logic
- Keep README files up to date
- Use OpenAPI/Swagger for API documentation

### 7. **Performance**

- Use DTOs to limit exposed data
- Implement pagination for list endpoints
- Cache frequently accessed data
- Use database indexes appropriately
- Optimize N+1 queries

---

## 🚫 Anti-Patterns to Avoid

### ❌ DON'T:

1. Put business logic in controllers
2. Access the database directly from controllers
3. Use global variables or singletons (except services)
4. Mix concerns (e.g., HTTP in services)
5. Return raw database entities from controllers (use DTOs)
6. Hardcode configuration values
7. Use `any` type excessively
8. Create God classes (too many responsibilities)
9. Skip validation
10. Ignore error handling

---

## 🔄 Migration Checklist

When migrating from Elysia to NestJS:

- [ ] Move routes to controllers
- [ ] Convert route handlers to controller methods
- [ ] Create modules for each feature
- [ ] Convert middleware to NestJS guards/interceptors
- [ ] Move services to NestJS services
- [ ] Create DTOs from validators
- [ ] Set up configuration management
- [ ] Configure database connection
- [ ] Implement exception filters
- [ ] Add validation pipes
- [ ] Write tests
- [ ] Update documentation

---

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [TypeScript Best Practices](https://typescript-eslint.io/rules/)
- [Airbnb TypeScript Style Guide](https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb-typescript)

---

## 📝 Version History

- **v1.0.0** (2025-01-29): Initial architecture rules
