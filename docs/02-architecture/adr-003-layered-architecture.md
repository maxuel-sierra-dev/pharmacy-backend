# ADR-003: Adopt a Layered Architecture

**Status:** Accepted — Implementation in progress.

## Context

The Pharmacy Platform backend is undergoing a modernization process using TypeScript and NestJS.

As part of this process, the application requires a consistent organization that separates HTTP communication, application operations, domain structures, and database access.

Without clear separation of responsibilities, controllers, business operations, and persistence logic can become tightly coupled and difficult to maintain.

## Decision

Adopt a layered architecture to organize backend modules and separate their responsibilities.

The current structure consists of four main layers:

- **Interfaces:** Handles incoming HTTP requests through controllers.
- **Application:** Coordinates application operations and performs current application-level validations.
- **Domain:** Defines domain entities and their data structures.
- **Infrastructure:** Handles persistence and database communication through repositories and Prisma.

## Implementation

The architecture has been applied to the following modules:

### Inventory

```text
inventory/
├── application/
├── domain/
├── infrastructure/
├── interfaces/
└── inventory.module.ts
```

### Employees

```text
employees/
├── application/
├── domain/
├── infrastructure/
├── interfaces/
└── employees.module.ts
```

Both modules use NestJS dependency injection to connect their components.

The current dependency flow is:

```text
HTTP Request
     |
     v
Controller
     |
     v
Service
     |
     v
Repository
     |
     v
PrismaService
     |
     v
Database
```

## Reasons

- **Separation of responsibilities:** Each layer has a defined role.
- **Maintainability:** Changes to one responsibility can be managed without placing all application logic in a single component.
- **Modularity:** Business capabilities can be organized into independent NestJS modules.
- **Testability:** Services and repositories can be tested separately with appropriate dependency isolation.
- **Extensibility:** Additional modules and application capabilities can follow a consistent structure.

## Consequences

### Expected benefits

- Better organization of backend components.
- Clearer separation between HTTP handling and persistence.
- More consistent development conventions.
- A foundation for future testing and architectural improvements.

### Considerations

- The current services depend directly on repository implementations from the infrastructure layer.
- Domain entities currently represent data structures and do not yet encapsulate extensive business rules.
- Repository implementations are not completely consistent: Inventory maps database records into entity instances, while Employees currently returns Prisma records directly.
- Additional validation and testing mechanisms are still needed.

## Architectural Scope

This decision documents a layered architecture.

It does not claim full compliance with Clean Architecture or strict Hexagonal Architecture. Those approaches have additional dependency-management and isolation requirements that are not currently demonstrated throughout the codebase.

## Implementation Status

The layered structure is currently implemented in the Inventory and Employees modules.

Other modules may adopt or evolve toward this organization as the backend modernization progresses.

This document will be updated as the architecture evolves.