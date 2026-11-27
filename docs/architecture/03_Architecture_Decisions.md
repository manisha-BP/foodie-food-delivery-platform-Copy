# Foodie – Architecture Decision Records

## ADR-001: Use Modular Monolith Architecture

### Context
The application contains multiple business modules, including users, restaurants, menus, carts, orders, payments and delivery.

### Decision
The initial implementation will use a modular monolith with Spring Boot.

### Reasons
- Easier initial development and deployment.
- Lower infrastructure complexity.
- Easier local debugging.
- Business modules can be tested independently.
- Clear module boundaries allow future extraction into microservices.

### Consequences
- Module dependencies must be controlled.
- Business responsibilities should remain separated.
- Shared database access must be designed carefully.

## ADR-002: Use MySQL as the Primary Database

### Context
The platform requires relational data and transactional consistency.

### Decision
Use MySQL 8 with Spring Data JPA and Hibernate.

### Reasons
- Supports relational data modelling.
- Supports transactions and foreign keys.
- Suitable for order and payment records.
- Integrates well with Spring Boot.

## ADR-003: Use JWT Authentication

### Context
The application supports multiple user roles and a separate React frontend.

### Decision
Use Spring Security and JWT-based authentication.

### Reasons
- Stateless API authentication.
- Supports role-based authorization.
- Suitable for a frontend/backend separated architecture.

## ADR-004: Introduce Redis and RabbitMQ Incrementally

### Context
Caching and asynchronous processing can improve performance and responsiveness.

### Decision
Introduce Redis and RabbitMQ after the core ordering workflow is working.

### Reasons
- Avoid unnecessary infrastructure in the initial phase.
- Add caching based on measured access patterns.
- Use asynchronous messaging for notifications and other suitable background work.

## ADR-005: Use Backend-Controlled Order and Payment Processing

### Context
Order creation and payment callbacks must be reliable and protected against duplicate requests.

### Decision
The backend will own pricing calculations, order state transitions and payment verification.

### Reasons
- Prevent client-side price manipulation.
- Preserve transactional consistency.
- Support idempotent payment processing.
- Protect order and payment integrity.