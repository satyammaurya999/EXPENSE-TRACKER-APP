import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import AuthLayout from "./components/layout/AuthLayout.jsx";
import ProtectedRoute from "./components/routing/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Register from "./pages/Register.jsx";
import TransactionForm from "./pages/TransactionForm.jsx";
import Transactions from "./pages/Transactions.jsx";

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> }
    ]
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/transactions", element: <Transactions /> },
      { path: "/transactions/new", element: <TransactionForm /> },
      { path: "/transactions/:id/edit", element: <TransactionForm /> },
      { path: "/profile", element: <Profile /> }
    ]
  },
  { path: "*", element: <Navigate to="/" replace /> }
]);
