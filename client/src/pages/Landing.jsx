import { ArrowRight, BarChart3, ShieldCheck, Wallet } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Landing = () => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-sm text-slate-300">
            <Wallet size={16} />
            Personal Finance Tracker
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Personal Finance Tracker
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Track income, control spending, and understand your money with a secure dashboard built for everyday personal finance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn-primary">
              Get started
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15">
              Sign in
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/10 p-4 shadow-soft backdrop-blur">
          <div className="grid gap-4">
            {[
              ["Income", "$7,840", "bg-mint/20 text-mint"],
              ["Expenses", "$3,215", "bg-coral/20 text-coral"],
              ["Balance", "$4,625", "bg-gold/20 text-gold"]
            ].map(([label, value, tone]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">{label}</p>
                    <p className="mt-2 text-3xl font-bold">{value}</p>
                  </div>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${tone}`}>
                    <BarChart3 size={21} />
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-lg border border-white/10 bg-slate-900/80 p-5">
              <div className="flex items-center gap-3 text-mint">
                <ShieldCheck size={22} />
                <p className="font-semibold">JWT protected account access</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
