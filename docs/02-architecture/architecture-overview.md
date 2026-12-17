# Architecture Overview

## 1. Project Overview

The Pharmacy Platform is an e-commerce backend for pharmacy operations. Its backend is undergoing a progressive modernization from JavaScript/Node.js to TypeScript and NestJS.

The modernization aims to improve modularity, maintainability, separation of responsibilities, and the structure of the application.

The frontend is planned as a separate project to allow independent development and maintenance.

## 2. Application Composition

The application uses NestJS modules to organize and register its functionality.

Currently, `AppModule` registers the following modules:

- `EmployeesModule`
- `EmployeeAccessModule`
- `InventoryModule`

As the modernization progresses, additional modules will be integrated into the application.

## 3. Modular Architecture

Each module groups the components responsible for a specific business capability.

The current `inventory` module is organized into four layers:

```text
inventory/
├── application/
│   └── inventory.service.ts
├── domain/
│   └── inventory.entity.ts
├── infrastructure/
│   └── inventory.repository.ts
├── interfaces/
│   └── inventory.controller.ts
└── inventory.module.ts
```

### Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Interfaces | Exposes HTTP endpoints and receives client requests. |
| Application | Coordinates application operations and applies the current business validations. |
| Domain | Defines the Inventory entity and its data structure. |
| Infrastructure | Handles data persistence through Prisma. |

## 4. Inventory Module

The Inventory module manages inventory-related operations.

Its controller currently exposes the following endpoints:

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/inventory` | Retrieve all inventory records. |
| GET | `/inventory/:id` | Retrieve an inventory record by ID. |
| POST | `/inventory` | Create an inventory record. |
| PUT | `/inventory/:id` | Update an inventory record. |
| DELETE | `/inventory/:id` | Delete an inventory record. |

### Domain Entity

The `Inventory` class represents an inventory record in the domain.

It currently defines these properties:

- `ID_Inventory`
- `ID_Medicines`
- `Available_Quantity`
- `Update_Date`

The entity encapsulates the inventory data through its constructor. Business rules and domain validations have not yet been implemented in this class.

### Application Layer

`InventoryService` coordinates inventory operations.

Its current responsibilities include:

- Retrieving inventory records.
- Checking whether an inventory record exists.
- Checking required data when creating records.
- Coordinating create, update, and delete operations through the repository.

### Infrastructure Layer

`InventoryRepository` handles database operations through `PrismaService`.

It currently supports:

- Retrieving all inventory records.
- Finding a record by its identifier.
- Creating inventory records.
- Updating inventory records.
- Deleting inventory records.

The repository also retrieves the associated medicine information through Prisma relations.

### Interfaces Layer

`InventoryController` exposes the HTTP endpoints and delegates operations to `InventoryService`.

The controller uses NestJS decorators and `ParseIntPipe` to process route identifiers.

## 5. Dependency Injection

NestJS dependency injection is used to connect the components.

The `InventoryModule` registers:

- `InventoryController` as a controller.
- `InventoryService` as a provider.
- `InventoryRepository` as a provider.
- `PrismaModule` as an imported module.

The service receives the repository through its constructor, while the repository receives `PrismaService`.

The current dependency flow is:

```text
HTTP Request
     |
     v
InventoryController
     |
     v
InventoryService
     |
     v
InventoryRepository
     |
     v
PrismaService
     |
     v
Configured Database
```

## 6. Persistence

Prisma is used as the database access layer.

The repository interacts with the Prisma inventory model and maps database records into `Inventory` entity instances.

The Prisma schema is configured to use PostgreSQL as its database provider.

The database connection URL is supplied through the `DATABASE_URL`
environment variable. Database deployment and full integration remain
subject to further implementation and verification.

## 7. Current Architecture Status

The inventory module provides an initial implementation of the layered structure.

The following aspects are already present:

- NestJS module organization.
- Separation between controller, service, repository, and entity.
- Dependency injection.
- Prisma-based persistence.
- Basic CRUD operations.

The architecture is still evolving. The following improvements remain relevant:

- Introduce DTOs for request data.
- Add structured validation.
- Replace generic errors with appropriate NestJS exceptions.
- Review update operations to handle partial data safely.
- Strengthen domain-level business rules.
- Add automated tests.

## 8. Architectural Evolution

This document describes the architecture currently visible in the codebase, not a final architecture specification.

As the migration progresses, the documentation will be updated to reflect implemented changes and architectural decisions.