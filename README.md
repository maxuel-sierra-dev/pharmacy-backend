# Pharmacy Platform — Backend

**Modernizing a pharmacy e-commerce platform with TypeScript, NestJS, and PostgreSQL.**

## Overview

Pharmacy Platform is a pharmacy e-commerce platform in development, designed to connect consumers with pharmacies through a centralized digital experience.

The platform aims to simplify medication discovery and purchasing by helping consumers identify which pharmacies offer the medicines they need.

The long-term vision includes inventory management, online orders, delivery coordination, prescription management, and communication between pharmacies and customers.

This repository focuses on the **backend modernization** of the platform, progressively migrating an existing JavaScript/Node.js application to TypeScript and NestJS.

The frontend is developed independently to support separate development, maintenance, and deployment.

## Engineering Objectives

This project is an opportunity to apply and demonstrate software engineering practices beyond basic feature development:

- Modernize an existing backend without losing its original functionality.
- Establish a modular and maintainable architecture.
- Improve separation of responsibilities and dependency management.
- Design a reliable database structure.
- Apply secure development practices.
- Prepare the application for future cloud infrastructure and DevOps automation.

## Technology Stack

| Area | Technologies |
|---|---|
| Runtime | Node.js |
| Languages | TypeScript, JavaScript |
| Backend Framework | NestJS 11 |
| HTTP Platform | Express 5 |
| ORM | Prisma 7 |
| Database | PostgreSQL |
| Supporting Tools | Git, npm |

## Architecture

The backend uses a modular, layered organization.

Each module separates its main responsibilities:

- **Domain:** Entities and business concepts.
- **Application:** Services and application logic.
- **Infrastructure:** Repositories and persistence implementations.
- **Interfaces:** Controllers and HTTP communication.

### Current project structure

```text
src/
├── customer/
│   ├── account/
│   ├── cart/
│   ├── cart-items/
│   └── orders/
│
├── pharmacy/
│   ├── auth/
│   ├── employee-access/
│   ├── employees/
│   ├── inventory/
│   ├── invoices/
│   ├── medicines/
│   ├── payroll/
│   ├── reports/
│   ├── sale-items/
│   ├── sales/
│   └── suppliers/
│
├── prisma/
├── config/
├── constants/
├── errors/
├── middlewares/
├── utils/
└── validations/
```

The existing application contains legacy JavaScript modules alongside newer NestJS/TypeScript modules.

## Migration Status

**Current status: In Development**

The backend is being modernized progressively.

| Module | Current implementation |
|---|---|
| Employees | NestJS / TypeScript |
| Employee Access | NestJS / TypeScript |
| Inventory | NestJS / TypeScript |
| Other existing modules | Legacy JavaScript |

The database schema and application integration are still evolving.

## Development Roadmap

- [x] Initialize the NestJS and TypeScript backend.
- [x] Establish an initial modular and layered structure.
- [x] Migrate the initial Employees, Employee Access, and Inventory modules.
- [ ] Complete the migration of legacy JavaScript modules.
- [ ] Review and strengthen architectural boundaries.
- [ ] Complete the database design and integration.
- [ ] Improve input validation and error handling.
- [ ] Strengthen authentication and authorization.
- [ ] Expand automated testing.
- [ ] Containerize the application with Docker.
- [ ] Automate infrastructure provisioning with AWS and Terraform.
- [ ] Establish CI/CD pipelines with GitHub Actions.
- [ ] Introduce monitoring and observability.

## Future Product Capabilities

The following capabilities belong to the platform's long-term vision and are not presented as completed features:

- Medication discovery and pharmacy availability.
- Pharmacy catalog and inventory management.
- Online shopping and order management.
- Delivery coordination.
- Prescription management.
- Potential health insurance integrations.
- Customer communication channels.
- Multi-pharmacy SaaS capabilities.

## Project Philosophy

The goal is not simply to build a working pharmacy application.

It is to demonstrate the ability to **design, develop, modernize, secure, and prepare a software platform for growth**, applying sound engineering decisions throughout its evolution.