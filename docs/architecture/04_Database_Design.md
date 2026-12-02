
# Foodie - Database Design

## 1. Database
MySQL 8

## 2. Core Entities

- users
- roles
- addresses
- restaurants
- food_categories
- menu_items
- carts
- cart_items
- orders
- order_items
- order_status_history
- payments
- delivery_partners
- delivery_assignments

## 3. Important Relationships

- User has many Addresses.
- Restaurant has many MenuItems.
- Restaurant has many FoodCategories.
- User has one active Cart.
- Cart has many CartItems.
- User has many Orders.
- Order has many OrderItems.
- Order has many OrderStatusHistory records.
- Order can have multiple Payment records.
- DeliveryPartner has many DeliveryAssignments.

## 4. Important Database Rules

- Use BIGINT or another consistent ID strategy for primary keys.
- Use foreign keys for relationships.
- Use DECIMAL for monetary values.
- Store timestamps for order and payment events.
- Store item name and price snapshots in order_items.
- Add indexes to frequently searched columns.
- Do not permanently delete historical orders or payment records.


erDiagram
USERS ||--o{ ADDRESSES : has
USERS ||--o{ RESTAURANTS : owns
RESTAURANTS ||--o{ MENU_ITEMS : contains
RESTAURANTS ||--o{ FOOD_CATEGORIES : offers
USERS ||--o| CARTS : has
CARTS ||--|{ CART_ITEMS : contains
MENU_ITEMS ||--o{ CART_ITEMS : selected
USERS ||--o{ ORDERS : places
RESTAURANTS ||--o{ ORDERS : receives
ORDERS ||--|{ ORDER_ITEMS : contains
ORDERS ||--o{ ORDER_STATUS_HISTORY : tracks
ORDERS ||--o{ PAYMENTS : has
DELIVERY_PARTNERS ||--o{ DELIVERY_ASSIGNMENTS : receives
ORDERS ||--o{ DELIVERY_ASSIGNMENTS : assigned

    USERS {
        bigint id PK
        string name
        string email
        string password
    }

    RESTAURANTS {
        bigint id PK
        bigint owner_id FK
        string name
        string address
    }

    MENU_ITEMS {
        bigint id PK
        bigint restaurant_id FK
        string name
        decimal price
        boolean available
    }

    ORDERS {
        bigint id PK
        bigint customer_id FK
        bigint restaurant_id FK
        decimal total_amount
        string status
    }

    ORDER_ITEMS {
        bigint id PK
        bigint order_id FK
        string item_name
        decimal item_price
        int quantity
    }

![img.png](img.png)