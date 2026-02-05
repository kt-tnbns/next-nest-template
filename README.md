# Next.js + NestJS Template

A full-stack TypeScript template with Next.js frontend and NestJS backend. This project provides a flexible API port that can connect to any database through Prisma adapters.

## 🎯 Project Philosophy

This template is designed as a **backend port/adaptor** that others can extend:
- **Database-agnostic**: Use any database supported by Prisma (PostgreSQL, MySQL, SQLite, MongoDB, etc.)
- **Adapter Pattern**: Prisma acts as an abstraction layer - swap databases without changing business logic
- **Clean Architecture**: Layered separation of concerns makes it easy to extend and maintain
- **API-First**: Focus on building robust APIs with automatic OpenAPI documentation

## 📁 Project Structure

```
next-nestjs-template/
├── core/                          # NestJS backend (Node.js)
│   ├── src/
│   │   ├── configs/               # Configuration files
│   │   │   ├── app.config.ts     # App config (CORS, ports, etc.)
│   │   │   └── constants.ts      # App-wide constants
│   │   ├── lib/                  # Shared libraries
│   │   │   ├── db.ts             # Prisma client singleton
│   │   │   ├── logger.ts         # Structured logging utility
│   │   │   └── errors/           # Error handling
│   │   │       ├── AppError.ts   # Base error class
│   │   │       ├── HttpError.ts  # HTTP-specific errors
│   │   │       └── index.ts
│   │   ├── common/               # Common utilities
│   │   │   ├── filters/          # Exception filters
│   │   │   ├── interceptors/     # Logging interceptors
│   │   │   ├── pipes/            # Validation pipes
│   │   │   └── decorators/       # Custom decorators
│   │   ├── types/                # TypeScript type definitions
│   │   │   ├── api.types.ts      # API response types
│   │   │   ├── error.types.ts    # Error types
│   │   │   └── index.ts
│   │   ├── validators/           # Zod validation schemas
│   │   │   ├── common.validator.ts  # Common schemas
│   │   │   └── index.ts
│   │   ├── modules/              # Feature modules
│   │   │   ├── health/           # Health check module
│   │   │   │   ├── health.controller.ts
│   │   │   │   ├── health.service.ts
│   │   │   │   ├── health.module.ts
│   │   │   │   └── dto/           # Data Transfer Objects
│   │   │   └── ...
│   │   ├── utils/                # Utility functions
│   │   │   ├── response.ts       # Response helpers
│   │   │   └── index.ts
│   │   ├── generated/
│   │   │   └── prisma/           # Generated Prisma Client
│   │   ├── app.module.ts         # Root application module
│   │   └── main.ts               # Application entry point
│   ├── prisma/
│   │   └── schema.prisma         # Prisma schema (adapter for your database)
│   ├── .env                      # Backend environment variables
│   ├── .env.template             # Backend env template
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── web/                          # Next.js frontend (pnpm)
│   ├── src/
│   │   ├── app/
│   │   │   ├── services/         # API service modules
│   │   │   ├── types/            # TypeScript type definitions
│   │   │   ├── page.tsx          # Home page with API demo
│   │   │   └── layout.tsx        # Root layout
│   │   └── lib/
│   │       ├── api.ts            # Axios client configuration
│   │       └── services.ts       # API service functions
│   ├── .env.local                # Frontend environment variables
│   ├── .env.template             # Frontend env template
│   ├── package.json
│   ├── next.config.ts
│   └── Dockerfile
├── package.json                  # Root package.json with unified scripts
├── docker-compose.yml            # Full stack (frontend + backend)
├── docker-compose.dev.yml        # Development with hot-reload
├── .prettierrc.json              # Shared Prettier config
├── .prettierignore
├── SETUP.md                      # Database setup guide
└── README.md
```

## 🏛️ Clean Architecture (Backend)

The backend follows clean architecture principles with clear separation of concerns:

### Layer Organization

```
src/
├── configs/        # Configuration & constants
├── lib/            # Shared libraries (DB, logger, errors)
├── common/         # Cross-cutting concerns (filters, interceptors, pipes, decorators)
├── types/          # TypeScript type definitions
├── validators/     # Zod validation schemas
├── modules/        # Feature modules (organized by domain)
│   ├── health/
│   │   ├── health.controller.ts   # HTTP request handlers
│   │   ├── health.service.ts      # Business logic
│   │   ├── health.module.ts       # Module definition
│   │   └── dto/                   # Data Transfer Objects
│   └── ...
├── utils/          # Helper functions (response builders, etc.)
├── app.module.ts   # Root application module
└── main.ts         # Application bootstrap
```

### Key Principles

- **Separation of Concerns**: Each layer has a single responsibility
- **Business Logic in Services**: Controllers are thin, services contain logic
- **Type Safety**: TypeScript types for all API responses and errors
- **Validation**: Zod schemas for request validation via DTOs
- **Error Handling**: Custom exception filters with global error handler
- **Structured Logging**: Consistent logging across the application
- **Response Standardization**: Unified API response format
- **Database Agnostic**: Prisma adapter pattern for flexible database integration

### Layer Responsibilities

**Controllers** (`*.controller.ts`): HTTP handling only
- Define endpoints and HTTP methods
- Validate inputs with DTOs
- Call service layer methods
- Return responses
- Minimal logic

**Services** (`*.service.ts`): Business logic
- Core application logic
- Database operations
- Data transformation
- Complex computations

**Modules** (`*.module.ts`): Dependency injection
- Organize related controllers, services, and providers
- Configure imports and exports
- Encapsulate feature boundaries

**Common** (`common/`): Cross-cutting concerns
- Exception filters (global error handling)
- Interceptors (logging, transformation)
- Pipes (validation, transformation)
- Decorators (custom metadata)

**DTOs** (`dto/`): Input validation
- Zod schemas for type-safe validation
- Reusable validation patterns
- Request/response contracts

**Utils** (`utils/`): Helper functions
- Response builders
- Data formatters
- Common utilities

**Types** (`types/`): Type definitions
- API response interfaces
- Shared type definitions
- Type exports

**Lib** (`lib/`): Shared libraries
- Database client
- Logger
- Error classes
- External integrations

### Example Flow

```
Request → Exception Filter → Controller → Service → Database
              ↓               ↓           ↓        ↓
          Logging      Validation    Logic    Data Access
              ↓               ↓           ↓        ↓
          Interceptor ← Response ← Result ← Query
```

## 🚀 Features

### Frontend
- **Next.js 16** with App Router and React 19
- **Axios** configured for API communication with interceptors
- **Type-safe** API client and services with TypeScript
- **Tailwind CSS 4** for modern styling

### Backend
- **NestJS** backend with TypeScript and Node.js runtime
- **Clean Architecture** with modular separation of concerns
- **Prisma ORM** as database adapter layer - connect to any database
- **Database-agnostic** - implement your own Prisma adapter for your preferred database
- **Swagger/OpenAPI** documentation with @nestjs/swagger
- **Error Handling** - custom exception filters with global error handler
- **Structured Logging** - consistent logging with interceptors
- **Zod Validation** - type-safe request validation via DTOs
- **Response Helpers** - standardized API responses
- **CORS** properly configured with flexible origin settings
- **Modular architecture** - organize features in self-contained modules
- **Database health checks** - monitor API and DB connectivity

### Development
- **Prettier** for consistent code formatting across both projects
- **Docker** and Docker Compose support for both dev and production
- **Environment variables** with .env.template files
- **Unified scripts** - manage both projects from root directory
- **Hot-reload** support for both frontend and backend

## 🛠️ Prerequisites

- **Node.js** 20+ (for Next.js and NestJS)
- **pnpm** (package management for both frontend and backend)
- **Docker** (optional, for containerization)
- A database (PostgreSQL, MySQL, SQLite, MongoDB, etc. - your choice via Prisma)

## ⚡ Quick Start

### Development (Local)

**Option 1: Using root-level commands (Recommended)**

1. **Clone and setup**
   ```bash
    git clone <your-repo>
    cd next-nestjs-template
   ```

2. **Install all dependencies**
   ```bash
   pnpm install:all
   ```

3. **Setup environment files**
   ```bash
   cp core/.env.template core/.env
   cp web/.env.template web/.env.local
   ```

4. **Start both services at once**
   ```bash
   pnpm dev
   # Or start individually:
   # pnpm start:core  (Backend on port 3000)
   # pnpm start:web   (Frontend on port 3001)
   ```

5. **Setup database** (first time only)
   ```bash
   # Generate Prisma Client
   pnpm db:generate

   # Push schema to database (or run migrations)
    pnpm db:push
    ```

6. **Configure your database** (first time only)
   - Set your `DATABASE_URL` in `core/.env` for your preferred database
   - Example formats:
     - PostgreSQL: `postgresql://user:password@localhost:5432/mydb?schema=public`
     - MySQL: `mysql://user:password@localhost:3306/mydb`
     - SQLite: `file:./dev.db`
     - MongoDB: `mongodb://user:password@localhost:27017/mydb?authSource=admin`

7. **Visit** http://localhost:3001 to see the template in action!

**With Docker:**

```bash
# Start all services with Docker
pnpm docker:dev

# Services:
# - Frontend: http://localhost:3001
# - Backend: http://localhost:3000
# Note: Configure your own database in docker-compose.yml if needed
```

**Option 2: Manual setup**

1. **Setup Backend**
    ```bash
    cd core
    cp .env.template .env
    pnpm install
    pnpm start:dev
    # Backend runs on http://localhost:3000
    ```

2. **Setup Frontend** (in a new terminal)
    ```bash
    cd web
    cp .env.template .env.local
    pnpm install
    pnpm dev
    # Frontend runs on http://localhost:3001
    ```

### Production (Docker)

```bash
# Build and run production containers
docker-compose up --build

# Or run in detached mode
docker-compose up -d
```

## 📝 Environment Variables

### Backend (`core/.env`)

```env
NODE_ENV=dev
PORT=3000
FRONTEND_URL=http://localhost:3001

# Database Configuration
# Set DATABASE_URL for your preferred database
# Examples:
# - PostgreSQL: postgresql://user:password@localhost:5432/mydb?schema=public
# - MySQL: mysql://user:password@localhost:3306/mydb
# - SQLite: file:./dev.db
# - MongoDB: mongodb://user:password@localhost:27017/mydb?authSource=admin
DATABASE_URL="your-database-connection-string"

# CORS Configuration
# Use '*' to allow all origins, or comma-separated list like 'http://localhost:3001,http://localhost:3002'
CORS_ALLOWED_ORIGINS=*
CORS_CREDENTIALS=false
```

**CORS Notes:**
- Use `CORS_ALLOWED_ORIGINS=*` for development (allows all origins)
- For production, specify exact origins: `CORS_ALLOWED_ORIGINS=https://yourdomain.com`
- If `CORS_CREDENTIALS=true`, you **cannot** use wildcard `*` - must specify exact origins
- Multiple origins: `CORS_ALLOWED_ORIGINS=http://localhost:3001,https://yourdomain.com`

### Frontend (`web/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
PORT=3001
```

**Frontend Notes:**
- `NEXT_PUBLIC_API_URL` - Backend API base URL (must start with `NEXT_PUBLIC_` to be accessible in browser)
- `PORT` - Port for Next.js dev server (default: 3001)
- To enable credentials/cookies, set `withCredentials: true` in `web/src/lib/api.ts` and update backend CORS settings accordingly

## 🗄️ Database Adapter

This template uses **Prisma ORM** as a database adapter layer, providing flexibility to connect to any database of your choice.

### Architecture Philosophy

This project is designed as a **port/API layer** that can work with any database through Prisma adapters:

- **Database-agnostic**: Use PostgreSQL, MySQL, SQLite, MongoDB, SQL Server, etc.
- **Adapter pattern**: Prisma acts as an abstraction layer between your API and database
- **Type-safe**: Generated Prisma Client ensures compile-time type safety
- **Easy migration**: Switch databases by updating `DATABASE_URL` and `schema.prisma`

### Setting Up Your Database

**Step 1: Choose Your Database**

Configure your preferred database in `core/.env`:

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

**Step 2: Update Prisma Schema**

Edit `core/prisma/schema.prisma`:

```prisma
// Update the provider based on your database
datasource db {
  provider = "postgresql"  // or "mysql", "sqlite", "mongodb", "sqlserver", etc.
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// Define your models
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**Step 3: Generate Prisma Client**

```bash
pnpm db:generate
```

**Step 4: Apply Schema Changes**

```bash
# Push changes directly (development)
pnpm db:push

# Or create a migration (production recommended)
pnpm db:migrate
```

### Prisma Commands

From the project root:

```bash
# Generate Prisma Client (run after schema changes)
pnpm db:generate

# Create and apply migrations
pnpm db:migrate

# Push schema changes without migrations (dev only)
pnpm db:push

# Open Prisma Studio (visual database browser)
pnpm db:studio
# Access at http://localhost:5555

# Reset database (warning: deletes all data)
pnpm db:reset

# First-time setup
pnpm db:setup
```

From the `core/` directory:

```bash
cd core

# Generate Prisma Client
pnpm db:generate

# Create migration
pnpm db:migrate

# Open Prisma Studio
pnpm db:studio

# Push schema changes
pnpm db:push
```

### Using Prisma in Services

```typescript
import { Injectable } from '@nestjs/common';
import { prisma } from '@/lib/db';

@Injectable()
export class UserService {
  async getAllUsers() {
    const users = await prisma.user.findMany();
    return { success: true, users };
  }

  async createUser(data: any) {
    const user = await prisma.user.create({ data });
    return { success: true, user };
  }
}
```

### Prisma Studio

Access the visual database browser:

```bash
pnpm db:studio
# Access at http://localhost:5555
```

Features:
- Browse and edit data
- Filter and sort records
- View relationships
- Execute queries

### Supported Databases

Prisma supports these databases (and more):
- PostgreSQL
- MySQL
- SQLite
- MongoDB
- SQL Server
- CockroachDB

See [Prisma docs](https://www.prisma.io/docs/reference/database-reference/connection-urls) for connection URL formats.

## 🔌 API Endpoints

The backend includes example endpoints:

- `GET /` - Welcome message with API info
- `GET /health` - Health check endpoint
- `GET /api` - Swagger/OpenAPI documentation UI
- `GET /api-json` - OpenAPI JSON specification

Example endpoints are defined in `core/src/modules/health/health.controller.ts`

## 💻 Usage

### Adding New API Endpoints (Clean Architecture Way)

Follow these steps to add a new feature following clean architecture:

1. **Define types** (`core/src/types/post.types.ts`):
    ```typescript
    export interface Post {
      id: number;
      title: string;
      content: string;
      createdAt: Date;
    }
    ```

2. **Create DTO** (`core/src/modules/post/dto/create-post.dto.ts`):
    ```typescript
    import { z } from 'zod';
    import { createZodDto } from 'nestjs-zod';

    export const createPostSchema = z.object({
      title: z.string().min(1).max(200),
      content: z.string().min(1),
    });

    export class CreatePostDto extends createZodDto(createPostSchema) {}
    ```

3. **Create service** (`core/src/modules/post/post.service.ts`):
    ```typescript
    import { Injectable } from '@nestjs/common';
    import { prisma } from '@/lib/db';
    import type { Post } from '@/types/post.types';

    @Injectable()
    export class PostService {
      async getAllPosts(): Promise<Post[]> {
        return await prisma.post.findMany();
      }

      async createPost(input: { title: string; content: string }): Promise<Post> {
        return await prisma.post.create({ data: input });
      }
    }
    ```

4. **Create controller** (`core/src/modules/post/post.controller.ts`):
    ```typescript
    import { Controller, Get, Post, Body } from '@nestjs/common';
    import { ApiTags, ApiOperation } from '@nestjs/swagger';
    import { PostService } from './post.service';
    import { CreatePostDto } from './dto/create-post.dto';
    import { ResponseHelper } from '@/utils';

    @Controller('posts')
    @ApiTags('Posts')
    export class PostController {
      constructor(private readonly postService: PostService) {}

      @Get()
      @ApiOperation({ summary: 'Get all posts' })
      async getAll() {
        const posts = await this.postService.getAllPosts();
        return ResponseHelper.success(posts);
      }

      @Post()
      @ApiOperation({ summary: 'Create post' })
      async create(@Body() createPostDto: CreatePostDto) {
        const post = await this.postService.createPost(createPostDto);
        return ResponseHelper.success(post, 'Post created');
      }
    }
    ```

5. **Create module** (`core/src/modules/post/post.module.ts`):
    ```typescript
    import { Module } from '@nestjs/common';
    import { PostController } from './post.controller';
    import { PostService } from './post.service';

    @Module({
      controllers: [PostController],
      providers: [PostService],
      exports: [PostService],
    })
    export class PostModule {}
    ```

6. **Register module** (`core/src/app.module.ts`):
    ```typescript
    import { Module } from '@nestjs/common';
    import { PostModule } from './modules/post/post.module';

    @Module({
      imports: [PostModule],
      // ...
    })
    export class AppModule {}
    ```

7. **Create frontend service** (`web/src/lib/services.ts`):
    ```typescript
    import { api } from '@/lib/api';

    export interface Post {
      id: number;
      title: string;
      content: string;
    }

    export const postService = {
      getAll: () => api.get<{ success: boolean; data: Post[] }>('/posts'),
      create: (data: { title: string; content: string }) =>
        api.post<{ success: boolean; data: Post }>('/posts', data),
    };
    ```

8. **Use in component**:
    ```typescript
    import { postService } from '@/lib/services';

    const { data } = await postService.getAll();
    console.log(data); // Post[]
    ```

## 🎨 Code Formatting

```bash
# Format backend
cd core && pnpm format

# Format frontend
cd web && pnpm format

# Check formatting without changes
cd core && pnpm format:check
cd web && pnpm format:check
```

## 📦 Available Scripts

### Root Level (Recommended)

Run these from the project root directory:

**Development:**
- `pnpm start:core` - Start backend (NestJS on port 3000)
- `pnpm start:web` - Start frontend (Next.js on port 3001)
- `pnpm dev` - Start both services concurrently
- `pnpm install:all` - Install dependencies for both projects

**Database:**
- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:migrate` - Create and apply migrations
- `pnpm db:push` - Push schema changes (dev only)
- `pnpm db:studio` - Open Prisma Studio (port 5555)
- `pnpm db:reset` - Reset database (deletes all data)
- `pnpm db:setup` - First-time database setup

**Code Quality:**
- `pnpm format` - Format code in both projects
- `pnpm format:check` - Check formatting in both projects

**Build & Deploy:**
- `pnpm build:web` - Build frontend for production

**Docker:**
- `pnpm docker:dev` - Start Docker development environment
- `pnpm docker:prod` - Start Docker production environment
- `pnpm docker:down` - Stop Docker containers

### Backend (`core/`)

**Development:**
- `pnpm start:dev` - Start development server with hot-reload
- `pnpm build` - Build for production
- `pnpm start:prod` - Start production server

**Database:**
- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:migrate` - Create and apply migrations
- `pnpm db:migrate:deploy` - Deploy migrations (production)
- `pnpm db:push` - Push schema changes without migrations
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:reset` - Reset database
- `pnpm db:seed` - Run database seed file

**Code Quality:**
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

### Frontend (`web/`)

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

## 🐳 Docker Commands

```bash
# Development
docker-compose -f docker-compose.dev.yml up
docker-compose -f docker-compose.dev.yml down

# Production
docker-compose up --build
docker-compose down

# View logs
docker-compose logs -f

# Rebuild specific service
docker-compose build backend
docker-compose build frontend
```

## 🏗️ Tech Stack

### Backend (core/)
- **Runtime:** Node.js 20+ (JavaScript runtime)
- **Framework:** NestJS (progressive web framework)
- **Language:** TypeScript
- **Architecture:** Clean Architecture with modular structure
- **Database Adapter:** Prisma ORM (database-agnostic, type-safe access)
- **Supported Databases:** PostgreSQL, MySQL, SQLite, MongoDB, SQL Server, and more
- **Validation:** Zod (type-safe schema validation via DTOs)
- **CORS:** @nestjs/cors (configurable cross-origin support)
- **Documentation:** @nestjs/swagger (OpenAPI/Swagger UI)
- **Config:** @nestjs/config (type-safe environment variables)
- **Logging:** Custom structured logger with interceptors
- **Error Handling:** Custom exception filters (AppError, HttpError)

### Frontend (web/)
- **Framework:** Next.js 16 (App Router)
- **React:** 19.2
- **Language:** TypeScript
- **HTTP Client:** Axios (with interceptors and type safety)
- **Styling:** Tailwind CSS 4
- **Linting:** ESLint

### Development Tools
- **Formatter:** Prettier (shared config)
- **Package Manager:** pnpm (for both frontend and backend)
- **Containerization:** Docker & Docker Compose
- **Orchestration:** Concurrently (run both services from root)

## 📚 Project Details

### API Client Configuration

The API client is located in `web/src/lib/api.ts` and provides:
- Axios instance with base URL configuration
- Request/response interceptors for global error handling
- TypeScript support for all HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Configurable credentials mode for authentication

### Type Safety

Both frontend and backend use TypeScript for type safety:
- **Backend:** Define types inline, in module files, or create a `core/src/types/` folder
- **Frontend:**
  - API response types: `web/src/lib/services.ts` or `web/src/app/types/`
  - Service functions: `web/src/lib/services.ts` or `web/src/app/services/`

### CORS Configuration

CORS is configured in `core/src/configs/app.config.ts`:
- **Development:** Use wildcard `*` to allow all origins
- **Production:** Specify exact origins for security
- **With Credentials:** When using cookies/auth, you must specify exact origins (no wildcard)
- **Flexible:** Supports single origin, multiple origins (comma-separated), or wildcard

The CORS middleware is applied in `core/src/main.ts` using `@nestjs/cors` with configurable methods, headers, and credentials.

### Route Organization

Backend routes are organized in `core/src/modules/`:
- Each feature module contains its own controller, service, and DTOs
- Modules are registered in `core/src/app.module.ts`
- Controllers define endpoints with decorators (`@Get`, `@Post`, etc.)
- Swagger documentation is automatically generated from decorators

### Swagger/OpenAPI Documentation

Access interactive API docs at `http://localhost:3000/api`:
- Auto-generated from controller decorators and DTOs
- Test endpoints directly in the browser
- View request/response schemas
- Export OpenAPI specification from `/api-json`

## 🔧 Troubleshooting

### CORS Errors

If you encounter CORS errors:

1. **"Access-Control-Allow-Origin: * when credentials mode is 'include'"**
   - **Problem:** Frontend has `withCredentials: true` but backend uses wildcard `*`
   - **Solution:** Either disable credentials in `web/src/lib/api.ts` OR set specific origins in `core/.env`:
     ```env
     CORS_ALLOWED_ORIGINS=http://localhost:3001
     CORS_CREDENTIALS=true
     ```

2. **CORS preflight fails**
   - Check that backend is running on the correct port (3000)
   - Verify `CORS_ALLOWED_ORIGINS` includes your frontend URL
   - Ensure backend has restarted after .env changes

3. **Endpoints return 404**
    - Verify module is registered in `core/src/app.module.ts`
    - Check that controller path matches frontend service calls
    - Check controller decorator (e.g., `@Controller('posts')`)

### Port Conflicts

If ports are already in use:

```bash
# Check what's using port 3000 or 3001
lsof -i :3000
lsof -i :3001

# Kill process if needed
kill -9 <PID>

# Or change ports in .env files
```

### Dependencies Not Installing

```bash
# For backend (pnpm)
cd core
rm -rf node_modules pnpm-lock.yaml
pnpm install

# For frontend (pnpm)
cd web
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Database Connection Issues

**Cannot connect to database:**

```bash
# Verify DATABASE_URL is correctly set in core/.env
# Check connection string format for your database

# If using Docker, restart containers
pnpm docker:down
pnpm docker:dev

# Test database connection manually
# Example for PostgreSQL:
psql -h localhost -U user -d database

# Example for MySQL:
mysql -h localhost -u user -p database
```

**Prisma Client not generated:**

```bash
# Generate Prisma Client
pnpm db:generate

# If that fails, try from core directory
cd core && pnpm db:generate
```

**Migration errors:**

```bash
# Reset database (WARNING: deletes all data)
pnpm db:reset

# Or manually reset
cd core
pnpm prisma migrate reset
```

**"Prisma Client did not initialize yet":**

```bash
# Generate client after any schema.prisma changes
pnpm db:generate
```

**Database port already in use:**

```bash
# Find process using your database port (e.g., 5432 for PostgreSQL, 3306 for MySQL)
lsof -i :5432

# Stop existing database service or change port in connection string
```

## 🤝 Contributing

Feel free to customize this template for your needs!

## 📄 License

MIT
