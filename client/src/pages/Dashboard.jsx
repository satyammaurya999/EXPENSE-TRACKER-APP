import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import CategoryBreakdownChart from "../components/dashboard/CategoryBreakdownChart.jsx";
import DashboardSkeleton from "../components/dashboard/DashboardSkeleton.jsx";
import StatCard from "../components/dashboard/StatCard.jsx";
import TransactionList from "../components/transactions/TransactionList.jsx";
import { useTransactions } from "../hooks/useTransactions.js";
import { buildSummary, categoryBreakdown, monthlySpending } from "../utils/analytics.js";
import { formatCurrency } from "../utils/formatters.js";

const Dashboard = () => {
  const { transactions, loading } = useTransactions();
  const summary = buildSummary(transactions);
  const monthly = monthlySpending(transactions);
  const categories = categoryBreakdown(transactions);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={ArrowUpCircle} label="Total income" value={formatCurrency(summary.income)} tone="mint" />
        <StatCard icon={ArrowDownCircle} label="Total expenses" value={formatCurrency(summary.expenses)} tone="coral" />
        <StatCard icon={Wallet} label="Current balance" value={formatCurrency(summary.balance)} tone="gold" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="card p-5 transition duration-300 hover:shadow-soft">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Monthly activity overview</h2>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="income" fill="#2fbf8f" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="#f46d5e" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <CategoryBreakdownChart data={categories} />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent transactions</h2>
        </div>
        <TransactionList transactions={transactions.slice(0, 6)} compact />
      </section>
    </div>
  );
};

export default Dashboard;
