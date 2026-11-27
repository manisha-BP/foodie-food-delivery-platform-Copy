# Foodie – Functional Requirements

## 1. Authentication and User Management

- FR-001: The system shall allow users to register using name, email, phone number and password.
- FR-002: The system shall validate user registration details.
- FR-003: The system shall allow registered users to log in.
- FR-004: The system shall generate JWT access tokens after successful authentication.
- FR-005: The system shall support role-based authorization.
- FR-006: Users shall be able to view and update their profiles.
- FR-007: Customers shall be able to manage multiple delivery addresses.

## 2. Restaurant Management

- FR-008: Customers shall be able to view available restaurants.
- FR-009: Customers shall be able to view restaurant details.
- FR-010: Restaurant owners shall be able to manage restaurant information.
- FR-011: Restaurant owners shall be able to manage restaurant operating hours.
- FR-012: Admins shall be able to approve or deactivate restaurants.

## 3. Food and Menu Management

- FR-013: Restaurant owners shall be able to create food categories.
- FR-014: Restaurant owners shall be able to add and update food items.
- FR-015: Restaurant owners shall be able to update food prices.
- FR-016: Restaurant owners shall be able to mark food items available or unavailable.
- FR-017: Customers shall be able to browse food items by restaurant.

## 4. Search and Discovery

- FR-018: Customers shall be able to search restaurants by name.
- FR-019: Customers shall be able to search food items.
- FR-020: Customers shall be able to filter restaurants by cuisine and rating.
- FR-021: Customers shall be able to sort search results.

## 5. Cart and Checkout

- FR-022: Customers shall be able to add food items to the cart.
- FR-023: Customers shall be able to update item quantities.
- FR-024: Customers shall be able to remove cart items.
- FR-025: The system shall validate item availability during checkout.
- FR-026: The backend shall calculate the final order amount.
- FR-027: The system shall validate coupons when applicable.

## 6. Order Management

- FR-028: Customers shall be able to place orders.
- FR-029: Restaurant owners shall be able to accept or reject orders.
- FR-030: Restaurant owners shall be able to update food preparation status.
- FR-031: Customers shall be able to view their order status.
- FR-032: Customers shall be able to view order history.
- FR-033: The system shall maintain order status history.
- FR-034: Customers shall be able to request cancellation according to cancellation rules.

## 7. Payment Management

- FR-035: Customers shall be able to select an available payment method.
- FR-036: The system shall support Cash on Delivery.
- FR-037: The system shall integrate with an online payment gateway.
- FR-038: The system shall verify payment results on the backend.
- FR-039: The system shall prevent duplicate payment processing.
- FR-040: The system shall maintain payment transaction records.

## 8. Delivery Management

- FR-041: The system shall support delivery partner registration.
- FR-042: Delivery partners shall be able to update their availability.
- FR-043: The system shall assign eligible delivery partners to orders.
- FR-044: Delivery partners shall be able to accept assignments.
- FR-045: Delivery partners shall be able to update delivery progress.
- FR-046: Customers shall be able to view delivery status.

## 9. Notifications

- FR-047: The system shall notify customers when important order events occur.
- FR-048: Restaurant owners shall receive new order notifications.
- FR-049: Delivery partners shall receive assignment notifications.

## 10. Admin Management

- FR-050: Admins shall be able to manage users.
- FR-051: Admins shall be able to manage restaurants.
- FR-052: Admins shall be able to monitor orders and payments.
- FR-053: Admins shall be able to view operational reports.

## 11. Reviews and Recommendations

- FR-054: Customers shall be able to submit reviews after eligible orders.
- FR-055: Customers shall be able to view restaurant ratings.
- FR-056: The system may recommend food and restaurants based on customer preferences and order history in Phase 2.