# NestJS API - Clean Architecture

A well-structured NestJS backend application following Clean Architecture principles with Prisma database adapter and Swagger documentation.

## 📋 Architecture

This API follows a modular, scalable architecture with clear separation of concerns:

```
src/
├── common/          # Cross-cutting concerns (filters, guards, interceptors, etc.)
├── config/          # Configuration management
├── infrastructure/  # External services (database, providers)
├── shared/          # Shared types, constants, enums
└── modules/         # Feature modules (domain-driven design)
```

## 🎯 Design Philosophy

This backend is designed as a **port/adaptor layer** that can connect to any database:

- **Database-agnostic**: Use any database supported by Prisma (PostgreSQL, MySQL, SQLite, MongoDB, SQL Server, etc.)
- **Adapter Pattern**: Prisma acts as an abstraction layer - swap databases without changing business logic
- **Clean Architecture**: Layered separation with controllers → services → database
- **API-First**: Automatic OpenAPI/Swagger documentation

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.x
- pnpm (recommended) or npm/yarn
- A database (PostgreSQL, MySQL, SQLite, MongoDB, etc. - your choice)

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.template .env
# Edit .env with your DATABASE_URL

# Generate Prisma client
pnpm db:generate

# Push database schema (or run migrations)
pnpm db:push

# Start development server
pnpm start:dev
```

### Database Configuration

Choose your database and update `DATABASE_URL` in `.env`:

```env
# PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"

# MySQL
DATABASE_URL="mysql://user:password@localhost:3306/mydb"

# SQLite
DATABASE_URL="file:./dev.db"

# MongoDB
DATABASE_URL="mongodb://user:password@localhost:27017/mydb?authSource=admin"
```

Update `prisma/schema.prisma` with your database provider:

```prisma
datasource db {
  provider = "postgresql"  // or "mysql", "sqlite", "mongodb", etc.
  url      = env("DATABASE_URL")
}
```

## 📚 API Documentation

- **API Base**: `http://localhost:3000/api`
- **Swagger Docs**: `http://localhost:3000/api`
- **Health Check**: `http://localhost:3000/health`
- **OpenAPI JSON**: `http://localhost:3000/api-json`

## 🏗️ Module Structure

Each module follows this structure:

```
modules/feature-name/
├── controllers/     # Route handlers (thin, delegate to services)
├── services/        # Business logic (no HTTP concerns)
├── dto/            # Data Transfer Objects (validation with Zod)
├── feature.module.ts
└── *.spec.ts       # Tests (unit tests for services, integration for controllers)
```

**Key Principles:**

- **Controllers**: HTTP only, validate with DTOs, delegate to services
- **Services**: Business logic, handle errors, no HTTP concerns
- **DTOs**: Single source of truth for validation with Zod schemas

## 🔧 Available Scripts

```bash
# Development
pnpm start:dev          # Start with hot-reload
pnpm start:debug        # Start with debug mode

# Building
pnpm build              # Build for production
pnpm start:prod         # Run production build

# Database (Prisma)
pnpm db:generate        # Generate Prisma client
pnpm db:push            # Push schema changes (dev only)
pnpm db:migrate         # Create and run migrations
pnpm db:migrate:deploy  # Deploy migrations (production)
pnpm db:studio          # Open Prisma Studio UI
pnpm db:reset           # Reset database (WARNING: deletes data)
pnpm db:seed            # Seed database

# Testing
pnpm test               # Run unit tests
pnpm test:e2e           # Run e2e tests
pnpm test:cov           # Run tests with coverage
pnpm test:watch         # Watch mode

# Code Quality
pnpm lint               # Run ESLint with auto-fix
pnpm format             # Format code with Prettier
```

## 📖 Conventions

### File Naming

- Controllers: `*.controller.ts`
- Services: `*.service.ts`
- Modules: `*.module.ts`
- DTOs: `*.dto.ts`
- Tests: `*.spec.ts`

### Class Naming

- Controllers: PascalCase + "Controller" suffix
- Services: PascalCase + "Service" suffix
- Guards: PascalCase + "Guard" suffix

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules (run `pnpm lint` before committing)
- Use Prettier for formatting (run `pnpm format` before committing)
- Write tests for all services and controllers (aim for >80% coverage)
- Use DTOs for validation with Zod schemas
- Return consistent response shapes
- Use NestJS exceptions (NotFoundException, ConflictException, etc.)
- Log with Logger (not console.log)
- Absolute imports: `import { X } from '@/infrastructure'`

## 🔒 Environment Variables

Create a `.env` file from `.env.template`:

```env
# Application
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:3001

# CORS Configuration
# Use '*' to allow all origins, or comma-separated list
CORS_ALLOWED_ORIGINS=*
CORS_CREDENTIALS=false

# Database (Your choice via Prisma)
DATABASE_URL="your-database-connection-string"
```

**CORS Notes:**
- Use `CORS_ALLOWED_ORIGINS=*` for development (allows all origins)
- For production, specify exact origins: `CORS_ALLOWED_ORIGINS=https://yourdomain.com`
- If `CORS_CREDENTIALS=true`, you **cannot** use wildcard `*`

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Watch mode
pnpm test:watch

# Coverage
pnpm test:cov

# Single test file
pnpm test -- health.service.spec.ts
```

## 🗄️ Database (Prisma Adapter)

This project uses Prisma ORM as a database adapter layer, providing flexibility to connect to any database.

### Supported Databases

Prisma supports these databases (and more):
- PostgreSQL
- MySQL
- SQLite
- MongoDB
- SQL Server
- CockroachDB

See [Prisma docs](https://www.prisma.io/docs/reference/database-reference/connection-urls) for connection URL formats.

### Prisma Schema

The schema is defined in `prisma/schema.prisma`. When you make changes:

```bash
# Generate Prisma client after schema changes
pnpm db:generate

# Push changes to database (development)
pnpm db:push

# Create a migration (production)
pnpm db:migrate
```

### Using the Database

The `DatabaseService` is globally available through dependency injection:

```typescript
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '@/infrastructure/database/database.service';

@Injectable()
export class UserService {
  constructor(private readonly database: DatabaseService) {}

  async getUsers() {
    return this.database.user.findMany();
  }
}
```

## 📦 Adding a New Module

1. Create the module structure:

```bash
mkdir -p src/modules/users/{controllers,services,dto}
```

2. Create files following the conventions:
   - `users.controller.ts` (with Swagger decorators)
   - `users.service.ts` (business logic)
   - `users.module.ts`
   - `create-user.dto.ts` (with Zod validation)
   - `update-user.dto.ts`

3. Register in `app.module.ts`:

```typescript
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [UsersModule],
  // ...
})
export class AppModule {}
```

4. Example controller with Swagger:

```typescript
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  @Get()
  @ApiOperation({ summary: 'Get all users' })
  findAll() {
    // implementation
  }
}
```

## 📚 Additional Documentation

See [../AGENTS.md](../AGENTS.md) for detailed architecture rules and coding conventions.

## 🤝 Contributing

1. Follow the architecture rules defined in `../AGENTS.md`
2. Write tests for new features (>80% coverage required)
3. Run linting and formatting before committing:
   ```bash
   pnpm lint
   pnpm format
   pnpm test
   ```
4. Keep modules independent and loosely coupled
5. Use global services (DatabaseService) via dependency injection
6. Add Swagger decorators to all controller endpoints
7. All routes are prefixed with `/api`

## 📝 License

MIT
