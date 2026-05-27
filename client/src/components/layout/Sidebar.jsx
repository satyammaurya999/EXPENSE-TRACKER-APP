import { BarChart3, CreditCard, LogOut, User, Wallet, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/transactions", label: "Transactions", icon: CreditCard },
  { to: "/profile", label: "Profile", icon: User }
];

const SidebarContent = ({ onClose }) => {
  const { logout } = useAuth();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint text-white">
          <Wallet size={21} />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">Finance Tracker</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Spend with clarity</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-6">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "bg-mint text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            <item.icon size={19} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <button className="btn-secondary w-full" onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};

const Sidebar = ({ open, onClose }) => (
  <>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:block">
      <SidebarContent />
    </aside>
    {open && (
      <div className="fixed inset-0 z-40 lg:hidden">
        <button className="absolute inset-0 bg-slate-950/40" aria-label="Close navigation" onClick={onClose} />
        <aside className="relative h-full w-72 bg-white shadow-soft dark:bg-slate-900">
          <button className="icon-btn absolute right-3 top-3" onClick={onClose} aria-label="Close navigation">
            <X size={18} />
          </button>
          <SidebarContent onClose={onClose} />
        </aside>
      </div>
    )}
  </>
);

export default Sidebar;
