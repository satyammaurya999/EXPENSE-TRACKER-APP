const Loading = ({ label = "Loading" }) => (
  <div className="flex min-h-48 items-center justify-center">
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-mint border-t-transparent" />
      {label}
    </div>
  </div>
);

export default Loading;
