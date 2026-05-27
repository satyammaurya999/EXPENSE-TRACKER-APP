const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="grid gap-4 md:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="card animate-pulse p-5">
          <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-8 w-36 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      ))}
    </div>
    <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="card h-96 animate-pulse bg-slate-100 dark:bg-slate-900" />
      <div className="card h-96 animate-pulse bg-slate-100 dark:bg-slate-900" />
    </div>
  </div>
);

export default DashboardSkeleton;
