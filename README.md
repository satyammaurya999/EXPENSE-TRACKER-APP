# 🏗️ Advanced System Architecture

```mermaid
graph TB

    subgraph Client Side
        A[User Browser]
        B[React.js Frontend]
        C[Context API State Management]
        D[Axios API Layer]
        E[Recharts Analytics]
    end

    subgraph Server Side
        F[Express.js REST API]
        G[JWT Authentication Middleware]
        H[Controllers]
        I[Business Logic Layer]
        J[MongoDB Models]
    end

    subgraph Database Layer
        K[(MongoDB Atlas)]
    end

    A --> B
    B --> C
    C --> D
    D --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
```

---

# 📐 UML Diagrams

## 1️⃣ Use Case Diagram

```mermaid
graph LR

    User((User))

    User --> A[Register Account]
    User --> B[Login]
    User --> C[Add Transaction]
    User --> D[Edit Transaction]
    User --> E[Delete Transaction]
    User --> F[View Dashboard]
    User --> G[Filter Transactions]
    User --> H[Export CSV]
    User --> I[Manage Categories]
```

---

## 2️⃣ Class Diagram

```mermaid
classDiagram

    class User {
        +String name
        +String email
        +String password
        +Date createdAt
    }

    class Transaction {
        +ObjectId userId
        +String title
        +Number amount
        +String type
        +String category
        +String note
        +Date date
    }

    class Category {
        +ObjectId userId
        +String categoryName
    }

    User "1" --> "Many" Transaction
    User "1" --> "Many" Category
```

---

## 3️⃣ Authentication Flow Diagram

```mermaid
sequenceDiagram

    participant User
    participant Frontend
    participant Backend
    participant Database

    User->>Frontend: Enter Login Credentials
    Frontend->>Backend: POST /login
    Backend->>Database: Verify User
    Database-->>Backend: User Found
    Backend-->>Frontend: JWT Token
    Frontend-->>User: Login Successful
```

---

## 4️⃣ Transaction Workflow Diagram

```mermaid
flowchart LR

    A[User Adds Transaction]
    B[Frontend Validation]
    C[Send API Request]
    D[Backend Controller]
    E[MongoDB Database]
    F[Update Dashboard]

    A --> B --> C --> D --> E --> F
```

---

## 5️⃣ Database ER Diagram

```mermaid
erDiagram

    USER ||--o{ TRANSACTION : creates
    USER ||--o{ CATEGORY : owns

    USER {
        string id
        string name
        string email
        string password
    }

    TRANSACTION {
        string id
        string userId
        number amount
        string title
        string type
        string category
        string note
        date date
    }

    CATEGORY {
        string id
        string userId
        string categoryName
    }
```