import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    await register(values);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
      <div className="bg-mint p-8 text-white">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-3 text-emerald-50">Set up secure finance tracking with default categories ready from day one.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 p-8">
        <div>
          <label className="label">Name</label>
          <input className="input mt-2" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} required minLength={2} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input mt-2" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input mt-2" type="password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required minLength={6} />
        </div>
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          Already registered? <Link to="/login" className="font-semibold text-mint">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
