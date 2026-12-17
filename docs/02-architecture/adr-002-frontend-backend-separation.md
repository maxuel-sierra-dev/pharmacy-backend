# ADR-002: Frontend and Backend Separation

**Status:** Accepted — Implementation in progress.

## Context

The Pharmacy Platform requires a frontend and a backend to support its e-commerce functionality.

As part of the modernization process, the decision was made to maintain the frontend and backend as independent projects.

## Decision

Develop and maintain the frontend and backend separately, using independent project structures and repositories.

The backend will expose API endpoints that the frontend will consume to interact with the platform.

## Reasons

- **Independent development:** Frontend and backend can evolve without requiring changes to the same project structure.
- **Maintainability:** Each application can have its own dependencies, configuration, and development workflow.
- **Separation of responsibilities:** The frontend focuses on user interaction, while the backend handles business logic, data access, and API operations.
- **Flexibility:** Different technologies and development strategies can be adopted for each application.
- **Deployment independence:** Each application can eventually have its own deployment and release process.

## Consequences

**Expected benefits:**

- Clear separation between presentation and backend logic.
- Independent development workflows.
- Easier maintenance and evolution of each application.
- Greater flexibility for future integrations.

**Considerations:**

- API contracts must be maintained between both applications.
- Authentication, CORS, and communication security must be configured appropriately.
- Independent deployment requires coordination between frontend and backend versions.

## Implementation Status

The backend is being developed as an independent project.

The frontend is planned as a separate project and will consume the backend API.

The integration and deployment strategy will be defined as development progresses.