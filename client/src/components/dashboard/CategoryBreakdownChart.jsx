import { AlertCircle, ArrowUpRight, Layers3, PlusCircle, Sparkles } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "../../utils/formatters";

const CATEGORY_COLORS = [
  { solid: "#2dd4bf", soft: "from-teal-400/20 to-emerald-500/10" },
  { solid: "#60a5fa", soft: "from-blue-400/20 to-cyan-500/10" },
  { solid: "#f59e0b", soft: "from-amber-400/20 to-orange-500/10" },
  { solid: "#fb7185", soft: "from-rose-400/20 to-pink-500/10" },
  { solid: "#a78bfa", soft: "from-violet-400/20 to-indigo-500/10" },
  { solid: "#34d399", soft: "from-emerald-400/20 to-lime-500/10" }
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-lg border border-slate-200 bg-white/95 px-4 py-3 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-950/95">
      <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {formatCurrency(item.value)} • {item.percent.toFixed(1)}%
      </p>
    </div>
  );
};

const CategoryCard = ({ item, index }) => {
  const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];

  return (
    <div className={`group rounded-lg border border-slate-200 bg-gradient-to-br ${color.soft} p-4 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft dark:border-slate-800 dark:hover:border-slate-700`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-3.5 w-3.5 rounded-full shadow-sm" style={{ backgroundColor: color.solid }} />
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.percent.toFixed(1)}% of total</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-1 text-xs font-bold text-emerald-600 dark:bg-slate-900/80">
          <ArrowUpRight size={12} />
          {index === 0 ? "Top" : "Active"}
        </span>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-xl font-extrabold text-slate-900 dark:text-white">{formatCurrency(item.value)}</p>
        <div className="h-2 w-20 overflow-hidden rounded-full bg-white/70 dark:bg-slate-800">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max(item.percent, 8)}%`, backgroundColor: color.solid }} />
        </div>
      </div>
    </div>
  );
};

const CategoryBreakdownChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + Number(item.value), 0);
  const chartData = data
    .map((item) => ({
      ...item,
      value: Number(item.value),
      percent: total ? (Number(item.value) / total) * 100 : 0
    }))
    .sort((a, b) => b.value - a.value);

  if (!chartData.length) {
    return (
      <section className="card overflow-hidden p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-mint">Insights</p>
            <h2 className="mt-1 text-lg font-extrabold leading-none text-slate-900 dark:text-white">Category breakdown</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-mint/10 text-mint">
            <Layers3 size={21} />
          </div>
        </div>
        <div className="mt-8 flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <PlusCircle className="text-mint" size={38} />
          <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">No category data yet</h3>
          <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            Add a few income or expense transactions to unlock category analytics.
          </p>
        </div>
      </section>
    );
  }

  const hasOnlyOneCategory = chartData.length === 1;

  return (
    <section className="card overflow-hidden p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-mint">Insights</p>
          <h2 className="mt-1 text-lg font-extrabold leading-none text-slate-900 dark:text-white">Category breakdown</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Spending mix by category with totals and contribution share.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-2 text-xs font-bold text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          <Sparkles size={14} className="text-amber-400" />
          {chartData.length} active {chartData.length === 1 ? "category" : "categories"}
        </div>
      </div>

      {hasOnlyOneCategory && (
        <div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <AlertCircle className="mt-0.5 shrink-0" size={18} />
          <p>Add transactions in more categories to make the donut comparison richer.</p>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center overflow-visible rounded-lg border border-slate-200 bg-slate-50/80 p-5 shadow-inner transition duration-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950/35">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 16, right: 16, bottom: 16, left: 16 }}>
              <defs>
                {CATEGORY_COLORS.map((color, index) => (
                  <linearGradient key={color.solid} id={`categoryGradient${index}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={color.solid} stopOpacity={1} />
                    <stop offset="100%" stopColor={color.solid} stopOpacity={0.72} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius="68%"
                outerRadius="88%"
                paddingAngle={chartData.length > 1 ? 5 : 1}
                cornerRadius={12}
                isAnimationActive
                animationDuration={900}
                stroke="rgba(255,255,255,0.72)"
                strokeWidth={1.5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={entry.name} fill={`url(#categoryGradient${index % CATEGORY_COLORS.length})`} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} allowEscapeViewBox={{ x: true, y: true }} wrapperStyle={{ zIndex: 60, outline: "none" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <div className="text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Total</p>
              <p className="mt-1 text-2xl font-extrabold leading-none text-slate-900 drop-shadow-sm dark:text-white">{formatCurrency(total)}</p>
            </div>
          </div>
        </div>

        <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {chartData.slice(0, 6).map((item, index) => (
            <CategoryCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryBreakdownChart;


