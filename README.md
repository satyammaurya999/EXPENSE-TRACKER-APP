# Personal Finance Tracker

A complete MERN stack personal finance application with JWT authentication, transaction management, custom categories, dashboard analytics, dark mode, responsive layouts, and CSV export.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Recharts
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Auth: JWT in an HTTP-only cookie and bcrypt password hashing

## Project Structure

```text
.
├── client
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── context
│   │   ├── hooks
│   │   ├── pages
│   │   ├── styles
│   │   └── utils
│   └── package.json
└── server
    ├── src
    │   ├── config
    │   ├── controllers
    │   ├── middleware
    │   ├── models
    │   ├── routes
    │   └── utils
    └── package.json
```

## Backend Setup

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Update `server/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/personal-finance-tracker
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## Frontend Setup

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Update `client/.env` if your API is not running on port `5000`:

```env
VITE_API_URL=http://localhost:5001/api
```

## API Endpoints

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Transactions:

- `GET /api/transactions`
- `POST /api/transactions`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `GET /api/transactions/summary`

Categories:

- `GET /api/categories`
- `POST /api/categories`

## Features

- Register and login with JWT authentication
- Password hashing with bcrypt
- HTTP-only JWT cookie with backend bearer-token fallback
- Protected backend and frontend routes
- Add, edit, delete, filter, search, and export transactions
- Default categories plus custom categories
- Dashboard totals, monthly spending chart, and category expense chart
- Responsive sidebar layout
- Dark mode support
- Toast notifications, loading states, and validation

## Running Locally

1. Start MongoDB locally or use a MongoDB Atlas connection string.
2. Start the backend from `server`.
3. Start the frontend from `client`.
4. Open `http://localhost:5173`.

## Production Notes

- Use a strong `JWT_SECRET`.
- Set `CLIENT_URL` to your deployed frontend origin.
- Configure MongoDB Atlas network access for deployed environments.
- Serve the Vite build from a static host or behind the Express app if desired.
