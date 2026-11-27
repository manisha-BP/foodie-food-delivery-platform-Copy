# Foodie – Non-Functional Requirements

## 1. Security
- Passwords must be encrypted using BCrypt hashing.
- Authentication must use JWT.
- APIs must enforce role-based access control.
- Sensitive configuration and API keys must not be committed to Git.
- Payment verification must be performed on the backend.
- Input validation must be applied to API requests.

## 2. Performance
- Frequently accessed restaurant and menu data should be optimized.
- Database queries should use suitable indexes.
- Pagination should be supported for large listings.
- Redis caching may be introduced for frequently accessed data.

## 3. Reliability
- Order creation must be transactionally consistent.
- Failed payment processing must not incorrectly confirm an order.
- Duplicate payment callbacks must be handled safely.
- Asynchronous notification failures should not break the order workflow.

## 4. Data Integrity
- Database foreign keys and unique constraints should be used.
- Monetary calculations must use decimal precision.
- Order items must preserve the original item name and price.
- Invalid order status transitions must be rejected.

## 5. Maintainability
- Backend code should follow clear module boundaries.
- Controllers, services, repositories and DTOs should have separate responsibilities.
- Common exception handling should be implemented.
- API documentation should be maintained using OpenAPI.
- Important design decisions should be documented.

## 6. Scalability
- The initial system will use a modular monolith.
- Modules should have clear responsibilities and dependencies.
- Caching and asynchronous processing will be introduced where useful.
- The design should allow future service extraction if justified.

## 7. Testing
- Business logic should have unit tests.
- Database interactions should have integration tests.
- Critical API flows should have integration tests.
- Security and authorization should be tested.
- Important failure and concurrency scenarios should be covered.

## 8. Monitoring and Logging
- Application logs should capture important business events.
- Sensitive information must not be logged.
- Health checks should be available.
- Production errors should be traceable using structured logging.

## 9. Deployment
- The application should support Docker-based deployment.
- Environment-specific configuration must be maintained.
- Production secrets must be stored securely.
- The deployed application should be accessible through a public URL.

## 10. Availability and Recovery
- Database backups should be planned for the deployed environment.
- External service failures should be handled gracefully.
- Message processing should support retries and dead-letter handling when RabbitMQ is introduced.