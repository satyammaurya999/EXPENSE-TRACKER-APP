import { Outlet } from "react-router-dom";

const AuthLayout = () => (
  <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950">
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center">
      <Outlet />
    </div>
  </main>
);

export default AuthLayout;
