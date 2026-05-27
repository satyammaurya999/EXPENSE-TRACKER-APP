import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("pft_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const persistSession = (payload) => {
    localStorage.setItem("pft_user", JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const register = async (values) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", values);
      persistSession(data);
      toast.success("Account created");
      return data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Registration failed. Check API connection.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (values) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", values);
      persistSession(data);
      toast.success("Welcome back");
      return data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Login failed. Check API connection.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.post("/auth/logout").catch(() => {});
    localStorage.removeItem("pft_user");
    setUser(null);
    toast.success("Logged out");
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), loading, register, login, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

