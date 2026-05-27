import { CalendarDays, Mail, User } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Your account details and secure session information.</p>
      </div>
      <section className="card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-mint text-3xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h3>
            <p className="text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <User className="text-mint" size={22} />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Name</p>
            <p className="font-semibold text-slate-900 dark:text-white">{user?.name}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <Mail className="text-coral" size={22} />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Email</p>
            <p className="break-all font-semibold text-slate-900 dark:text-white">{user?.email}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <CalendarDays className="text-amber-500" size={22} />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Joined</p>
            <p className="font-semibold text-slate-900 dark:text-white">{new Date(user?.createdAt || Date.now()).toLocaleDateString()}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
