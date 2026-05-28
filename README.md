# 💰 Personal Finance Tracker

<div align="center">

![MERN](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node](https://img.shields.io/badge/Backend-Node.js-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-darkgreen)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

### 🚀 A Full-Stack MERN Personal Finance Management Platform

Track income, manage expenses, visualize spending habits, and control your financial life with an intuitive analytics dashboard.

🌐 **Live Demo:** https://expensetracker.codesatyam.in
📦 **Backend API:** https://expense-tracker-app-pgor.onrender.com

</div>

---

# 📖 Overview

Personal Finance Tracker is a production-ready full-stack MERN application designed to help users monitor income, expenses, categories, budgets, and financial insights in real-time.

The application provides:

* Secure JWT Authentication
* Expense & Income Tracking
* Interactive Dashboard Analytics
* Category-Based Expense Breakdown
* Monthly Financial Reports
* Dark Mode UI
* CSV Export Support
* Fully Responsive Design

This project demonstrates:

* Full-stack MERN development
* REST API architecture
* Authentication & Authorization
* Database modeling
* Dashboard data visualization
* Production deployment
* Modern responsive UI/UX

---

# ✨ Features

## 🔐 Authentication System

* User Registration
* Secure Login/Logout
* JWT Authentication
* Password Hashing with bcrypt
* Protected Routes
* Session Persistence

---

## 💸 Transaction Management

Users can:

* Add Transactions
* Edit Transactions
* Delete Transactions
* Search Transactions
* Filter by Category
* Filter by Date
* Export CSV Reports

Supported Transaction Types:

* Income
* Expense

---

## 📊 Dashboard Analytics

The dashboard provides:

* Total Income
* Total Expenses
* Remaining Balance
* Monthly Spending Trend
* Category Breakdown Chart
* Recent Transactions

---

## 🎨 Modern UI/UX

* Fully Responsive Layout
* Dark Mode Support
* Glassmorphism Inspired Design
* Mobile Friendly Interface
* Animated Dashboard Cards
* Interactive Charts

---

# 🛠️ Tech Stack

## Frontend

| Technology      | Purpose             |
| --------------- | ------------------- |
| React.js        | UI Library          |
| Vite            | Frontend Build Tool |
| Tailwind CSS    | Styling             |
| Axios           | API Requests        |
| React Router    | Routing             |
| Recharts        | Data Visualization  |
| React Hot Toast | Notifications       |

---

## Backend

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| Node.js       | Runtime Environment           |
| Express.js    | Backend Framework             |
| MongoDB       | Database                      |
| Mongoose      | ODM                           |
| JWT           | Authentication                |
| bcryptjs      | Password Encryption           |
| cookie-parser | Cookie Handling               |
| cors          | Cross-Origin Resource Sharing |

---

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

# 📂 Project Structure

```bash
expense-tracker-app/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── main.jsx
│   │   └── router.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

---

# 🔌 API Endpoints

## Authentication APIs

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login`    | User login        |
| GET    | `/api/auth/me`       | Get current user  |
| POST   | `/api/auth/logout`   | Logout user       |

---

## Transaction APIs

| Method | Endpoint                    | Description          |
| ------ | --------------------------- | -------------------- |
| GET    | `/api/transactions`         | Get all transactions |
| POST   | `/api/transactions`         | Add transaction      |
| PUT    | `/api/transactions/:id`     | Update transaction   |
| DELETE | `/api/transactions/:id`     | Delete transaction   |
| GET    | `/api/transactions/summary` | Financial summary    |

---

## Category APIs

| Method | Endpoint          | Description     |
| ------ | ----------------- | --------------- |
| GET    | `/api/categories` | Get categories  |
| POST   | `/api/categories` | Create category |

---

# ⚙️ Environment Variables

## Backend `.env`

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

---

## Frontend `.env`

```env
VITE_API_URL=http://localhost:5001/api
```

---

# 🚀 Local Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/expense-tracker-app.git
```

---

## 2️⃣ Backend Setup

```bash
cd server
npm install
npm run dev
```

---

## 3️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

# 🌍 Deployment

## Frontend Deployment

* Render Static Site
* Custom Domain Support
* HTTPS Enabled

## Backend Deployment

* Render Web Service
* MongoDB Atlas Integration
* Environment Variable Configuration

## Database

* MongoDB Atlas Cloud Database

---

# 🔒 Security Features

* JWT Authentication
* Password Hashing
* Protected Routes
* Secure Cookies
* Input Validation
* Environment Variables
* CORS Protection

---

# 📈 Future Improvements

* AI Expense Prediction
* Budget Planning
* Expense Notifications
* Recurring Transactions
* Multi-Currency Support
* PDF Reports
* Google Authentication
* Mobile App Version

---

# 🧪 Performance Optimizations

* Lazy Loading
* Reusable Components
* API Request Optimization
* Efficient MongoDB Queries
* Responsive UI Rendering
* Optimized Build with Vite

---

# 📸 Screenshots

## Dashboard

Add dashboard screenshot here.

## Transaction Page

Add transaction page screenshot here.

## Analytics

Add analytics screenshot here.

---

# 👨‍💻 Developer

## Satyam Maurya

* Full Stack MERN Developer
* Passionate about scalable web applications
* Interested in backend systems and modern UI engineering

### 🌐 Portfolio

https://codesatyam.in

### 💼 GitHub

https://github.com/satyammaurya999

---

# ⭐ Why This Project Stands Out

This project is more than a CRUD application.

It demonstrates:

✅ Real-world MERN architecture
✅ Authentication & authorization
✅ Scalable backend structure
✅ Data visualization
✅ Responsive modern UI
✅ Production deployment
✅ Cloud database integration
✅ API-driven development
✅ Professional code organization

---

# 📜 License

This project is licensed under the MIT License.

---

# 🙌 Acknowledgements

Special thanks to:

* React Community
* MongoDB Atlas
* Render Platform
* Tailwind CSS
* Recharts
* Open Source Community

---

<div align="center">

### ⭐ If you like this project, give it a star on GitHub ⭐

</div>


