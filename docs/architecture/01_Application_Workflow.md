# Application Workflow Diagrams

This document contains the customer order workflow and the order status lifecycle.
The diagrams are written in **Mermaid**, so they can be maintained as text in this
Markdown file and rendered by a Mermaid-compatible Markdown preview.

---

## 1. Customer Order Workflow

```mermaid
flowchart TD
    A([Customer Login]) --> B[Browse Restaurants]
    B --> C[Select Restaurant]
    C --> D[View Food Menu]
    D --> E[Add Items to Cart]
    E --> F[Review Cart]
    F --> G[Checkout]
    G --> H[Validate Items and Prices]
    H --> I{Payment Method}

    I -->|Online| J[Initiate Payment]
    J --> K{Payment Verified?}
    K -->|Yes| M[Create Order]
    K -->|No| L[Payment Failed]
    I -->|COD| M

    M --> N[Restaurant Receives Order]
    N --> O{Restaurant Decision}
    O -->|Accept| P[Preparing Food]
    O -->|Reject| Q[Cancel / Refund if Required]

    P --> R[Ready for Pickup]
    R --> S[Delivery Partner Assigned]
    S --> T[Order Picked Up]
    T --> U[Out for Delivery]
    U --> V([Delivered])
```

## 2. Order Status Workflow

```mermaid
flowchart TD
    START((Start)) --> PLACED[PLACED]

    PLACED -->|Restaurant confirms| CONFIRMED[CONFIRMED]
    PLACED -->|Customer/system cancels| CANCELLED[CANCELLED]
    PLACED -->|Restaurant rejects| REJECTED[REJECTED]

    CONFIRMED -->|Food preparation starts| PREPARING[PREPARING]
    CONFIRMED -->|Cancellation allowed| CANCELLED
    CONFIRMED -->|Restaurant rejects| REJECTED

    PREPARING --> READY[READY_FOR_PICKUP]
    READY --> PICKED[PICKED_UP]
    PICKED --> OUT[OUT_FOR_DELIVERY]
    OUT --> DELIVERED[DELIVERED]

    CANCELLED --> END((End))
    REJECTED --> END
    DELIVERED --> END
```

## 3. Order Status Summary

| Status | Meaning |
|---|---|
| `PLACED` | Customer has successfully placed the order. |
| `CONFIRMED` | Restaurant has accepted the order. |
| `PREPARING` | Restaurant is preparing the food. |
| `READY_FOR_PICKUP` | Food is ready for collection by the delivery partner. |
| `PICKED_UP` | Delivery partner has collected the order. |
| `OUT_FOR_DELIVERY` | Order is on its way to the customer. |
| `DELIVERED` | Order has been delivered successfully. |
| `CANCELLED` | Order has been cancelled. |
| `REJECTED` | Restaurant has rejected the order. |

> Note: The transition labels describe the workflow represented in the source diagram.
> Whether cancellation is allowed after confirmation should be enforced by the application's
> business rules.
