# Pharmacy Platform — Project Overview

## 1. Project Description

Pharmacy Platform is a pharmacy e-commerce platform in development, designed to connect consumers with pharmacies through a centralized digital experience.

Its purpose is to simplify medication discovery and purchasing by helping consumers identify which pharmacies offer the medicines they need.

The project focuses on modernizing an existing backend while establishing a foundation for future platform capabilities.

## 2. Problem Statement

Finding a specific medication can require contacting or visiting multiple pharmacies to check availability.

Pharmacy Platform aims to address this problem by centralizing medication discovery and pharmacy availability, making the process more accessible and convenient.

## 3. Product Vision

The long-term vision is to develop a digital platform connecting consumers and pharmacies.

**Consumer capabilities — planned:**
- Search for medications.
- Identify pharmacies offering specific medications.
- Purchase medications online.
- Coordinate delivery.
- Manage medical prescriptions.
- Potential health insurance integrations.

**Pharmacy capabilities — planned:**
- Manage medication catalogs.
- Manage inventory and availability.
- Handle customer orders.
- Coordinate deliveries.
- Communicate with customers.

These capabilities represent the product vision and are not necessarily implemented in the current application.

## 4. Technology Stack

### Backend
- Node.js
- TypeScript 5.9.3
- NestJS 11.2.3
- Express 5.2.1 (NestJS HTTP platform)

### Database and ORM
- Prisma 7.10.0
- PostgreSQL
- PostgreSQL driver (`pg`)
- PostgreSQL Prisma adapter (`@prisma/adapter-pg`)
- MySQL driver (`mysql2`) — included as a dependency; current usage is not confirmed.

### Supporting Libraries
- Multer — file handling.
- CSV Parse — CSV processing.
- XLSX — spreadsheet processing.
- Node Cron — scheduled tasks.
- RxJS — reactive programming.
- Reflect Metadata — metadata support.

### Development Tools
- TypeScript
- NestJS CLI
- ts-node
- npm

### Planned Infrastructure and DevOps
- Docker
- AWS
- Terraform
- GitHub Actions
- CI/CD automation
- Monitoring and observability

The infrastructure and DevOps technologies listed above are planned and have not yet been implemented.

## 5. Current Development Status

**Status: In Development**

The project is undergoing a progressive backend modernization from JavaScript/Node.js to TypeScript/NestJS.

The current codebase contains both legacy JavaScript modules and newer TypeScript modules.

The following modules have an initial NestJS/TypeScript implementation:

- Employees
- Employee Access
- Inventory

The database schema and integration are still evolving.

## 6. Migration Scope

The modernization focuses on:

- Progressively migrating legacy JavaScript modules.
- Establishing a modular backend structure.
- Improving separation of responsibilities.
- Reviewing architectural decisions and dependencies.
- Evolving database design and integration.
- Improving validation, error handling, and security.
- Establishing a foundation for automated testing.

The frontend is developed independently from the backend.

## 7. Engineering Goals

The project aims to demonstrate software engineering practices through:

- Architectural design and technical decision-making.
- Backend development and modernization.
- Maintainable and modular code organization.
- Secure software development.
- Database design and integration.
- Testing and quality assurance.
- Future cloud infrastructure and DevOps automation.

## 8. Project Status

Pharmacy Platform is an evolving software engineering project.

Its current implementation, architectural decisions, and future capabilities are documented separately to distinguish existing functionality from planned development.