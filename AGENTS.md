# AGENTS.md - Guidelines for Agentic Coding

Essential guidelines for AI coding agents working on this repository.

## Project Structure

Monorepo with NestJS backend in `/core` and Next.js frontend in `/web`. Most work happens in `/core`.

---

## Essential Commands

```bash
cd core

# Development
pnpm start:dev          # Start with hot-reload
pnpm build              # Build for production

# Code Quality (RUN BEFORE COMMITTING)
pnpm lint               # Run ESLint with auto-fix
pnpm format             # Format code with Prettier

# Testing - CRITICAL
pnpm test               # Run all unit tests
pnpm test:e2e           # Run e2e tests
pnpm test:cov           # Run with coverage report
pnpm test:watch         # Watch mode for development

# SINGLE TEST - Use for specific files
pnpm test -- health.service.spec.ts
pnpm test -- --testPathPattern=health
```

---

## Code Style Guidelines

### Import Order (STRICT)

```typescript
// 1. Node.js built-ins
// 2. External packages (alphabetical)
import { Injectable, Logger } from '@nestjs/common';

// 3. Internal modules - use absolute imports @/
import { APP_NAME } from '@/shared/constants';

// 4. Relative imports (same directory)
import { UserService } from './user.service';

// 5. Type imports (use 'import type')
import type { Request } from 'express';
```

### Formatting Rules

Semicolons: **required** | Quotes: **single** | Line limit: **100** | Indent: **2 spaces** | Line endings: **LF**

### TypeScript Conventions

```typescript
// ✅ GOOD - Explicit types
interface CreateUserDto { email: string; }
async createUser(dto: CreateUserDto): Promise<User> { }

// ❌ BAD - Implicit any
async createUser(dto) { }
```

**Rules**: Use interfaces for public APIs, avoid `any`, return types required on public methods.

### Naming Conventions

- **Files**: `kebab-case` (user.service.ts)
- **Classes**: `PascalCase` with suffix (UserService, UserController, CreateUserDto)
- **Methods**: `camelCase` with verb prefix (getUserById)
- **Constants**: `UPPER_SNAKE_CASE` (APP_NAME)
- **Private members**: underscore prefix (_logger)

---

## Error Handling

### Use NestJS Exceptions

```typescript
import { NotFoundException, ConflictException } from '@nestjs/common';

// ✅ GOOD
async getUserById(id: string) {
  const user = await this.prisma.user.findUnique({ where: { id } });
  if (!user) throw new NotFoundException(`User ${id} not found`);
  return user;
}

// ❌ BAD
throw new Error('User not found');
```

**Never bypass global exception filter** - always use NestJS exceptions.

---

## Architecture Rules

### Module Structure

```
modules/feature-name/
├── controllers/      # Route handlers (thin)
├── services/         # Business logic
├── dto/             # Data Transfer Objects (validation)
├── feature.module.ts
└── *.spec.ts        # Tests
```

### Separation of Concerns

**Controllers**: HTTP only, validate with DTOs, delegate to services  
**Services**: Business logic, no HTTP concerns, handle errors  
**DTOs**: class-validator decorators, single source of truth

### Dependency Injection

```typescript
// ✅ GOOD - Constructor injection
@Injectable()
export class UserService {
  constructor(private readonly databaseService: DatabaseService) {}
}

// ❌ BAD - Property injection
@Injectable()
export class UserService {
  @Inject(DatabaseService)
  private readonly databaseService: DatabaseService;
}
```

---

## Testing Guidelines

### Test Structure

```typescript
describe('UserService', () => {
  let service: UserService;
  const mockDatabaseService = { user: { findUnique: jest.fn() } };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [UserService, { provide: DatabaseService, useValue: mockDatabaseService }],
    }).compile();
    service = module.get<UserService>(UserService);
  });

  it('should return user when found', async () => {
    mockDatabaseService.user.findUnique.mockResolvedValue({ id: '1' });
    expect(await service.findById('1')).toEqual({ id: '1' });
  });
});
```

**Best Practices**: Mock external dependencies, test success/failure paths, aim for >80% coverage.

---

## Common Patterns

### Logging

```typescript
private readonly logger = new Logger(UserService.name);
this.logger.log('Creating user');  // ✅ GOOD
console.log('Creating user');       // ❌ BAD
```

### Configuration

```typescript
// ✅ GOOD
const port = parseInt(process.env.PORT, 10) || 3000;

// ❌ BAD
const port = 3000;
```

---

## What to Avoid

❌ **Never**:
- Business logic in controllers
- Database access from controllers
- Return raw database entities (use DTOs)
- Use `any` type
- Hardcode configuration
- Skip validation
- Use plain `Error`
- Ignore test coverage
- Commit without running lint/test

✅ **Always**:
- Keep controllers thin
- Use services for business logic
- Validate inputs with DTOs
- Write tests
- Use TypeScript strictly
- Handle errors appropriately
- Log with Logger (not console.log)

---

## Pre-Commit Checklist

1. [ ] Tests pass: `pnpm test`
2. [ ] Lint passes: `pnpm lint`
3. [ ] Code formatted: `pnpm format`
4. [ ] No console.logs
5. [ ] No hardcoded values
6. [ ] New code has tests (>80% coverage)
7. [ ] Error handling in place

---

## Quick Reference

```bash
pnpm test -- health.service.spec.ts  # Run single test
pnpm format                          # Format all files
pnpm lint                            # Fix lint issues
pnpm start:dev                       # Start dev server
```

**Write clean, maintainable code. Refer to `/core/src` for examples.**
