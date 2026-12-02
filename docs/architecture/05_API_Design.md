# This file containing endpoints, methods, request/response examples and role permissions.


# Define API endpoints

Use these initial endpoints as your API contract.

1. Authentication APIs
   Method	Endpoint	Purpose
   POST	/api/auth/register	Register user
   POST	/api/auth/login	Login
   GET	/api/auth/profile	Get logged-in user

2. Restaurant APIs
   Method	Endpoint	Purpose
   GET	/api/restaurants	Get all restaurants
   GET	/api/restaurants/{id}	Get restaurant details
   POST	/api/restaurants	Create restaurant
   PUT	/api/restaurants/{id}	Update restaurant

3. Menu APIs
   Method	Endpoint	Purpose
   GET	/api/restaurants/{id}/menu	Get restaurant menu
   POST	/api/restaurants/{id}/menu	Add menu item
   PUT	/api/menu-items/{id}	Update menu item
   DELETE	/api/menu-items/{id}	Delete menu item

4. Cart APIs
   Method	Endpoint	Purpose
   GET	/api/cart	View cart
   POST	/api/cart/items	Add item
   PUT	/api/cart/items/{id}	Update quantity
   DELETE	/api/cart/items/{id}	Remove item

5. Order APIs
   Method	Endpoint	Purpose
   POST	/api/orders	Place order
   GET	/api/orders/my-orders	Order history
   GET	/api/orders/{id}	Order details
   PATCH	/api/restaurant/orders/{id}/status	Update order status

6. Payment APIs
   Method	Endpoint	Purpose
   POST	/api/payments/create	Initiate payment
   POST	/api/payments/webhook	Receive payment gateway event

7. Delivery APIs
   Method	Endpoint	Purpose
   GET	/api/delivery/assignments	View assigned deliveries
   POST	/api/delivery/assignments/{id}/accept	Accept delivery
   PATCH	/api/delivery/assignments/{id}/status	Update delivery status

# Define a standard API response
Our backend should return a consistent response structure.

Example:

    {
    "success": true,
    "message": "Restaurant fetched successfully",
    "data": {
    "id": 101,
    "name": "Food Paradise",
    "rating": 4.5
    },
    "timestamp": "2026-11-30T14:00:00"
    }
# Define error response

    {
    "success": false,
    "message": "Restaurant not found",
    "data": null,
    "timestamp": "2026-11-30T14:00:00"
    }
# Define authorization rules
        Role	                     Permissions
        CUSTOMER	                 Browse, cart, order, payment, reviews
        RESTAURANT_OWNER	         Manage restaurant, menu and orders
        DELIVERY_PARTNER	         View and update assigned deliveries
        ADMIN	                 Manage users, restaurants and application
        
        Remember: authorization must be enforced by Spring Security on the backend. Hiding a button in React is not sufficient.
