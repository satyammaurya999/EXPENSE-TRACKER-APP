import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [values, setValues] = useState({ email: "", password: "" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    await login(values);
    navigate(location.state?.from || "/dashboard", { replace: true });
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
      <div className="bg-ink p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-3 text-slate-300">Sign in to review your spending, add transactions, and keep your dashboard current.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 p-8">
        <div>
          <label className="label">Email</label>
          <input className="input mt-2" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input mt-2" type="password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required />
        </div>
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          New here? <Link to="/register" className="font-semibold text-mint">Create an account</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
