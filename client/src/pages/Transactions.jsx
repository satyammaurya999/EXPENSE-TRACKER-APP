import { Download, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/axios.js";
import Loading from "../components/common/Loading.jsx";
import TransactionList from "../components/transactions/TransactionList.jsx";
import { useCategories } from "../hooks/useCategories.js";
import { useTransactions } from "../hooks/useTransactions.js";
import { exportTransactionsToCsv } from "../utils/analytics.js";
import { useState } from "react";

const initialFilters = { search: "", category: "", type: "", startDate: "", endDate: "" };

const Transactions = () => {
  const [filters, setFilters] = useState(initialFilters);
  const { transactions, loading, refetch } = useTransactions(filters);
  const { categories } = useCategories();

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  const handleDelete = async (id) => {
    if (!confirm("Delete this transaction?")) return;
    await api.delete(`/transactions/${id}`);
    toast.success("Transaction deleted");
    refetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter, edit, export, and review your financial activity.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => exportTransactionsToCsv(transactions)}>
            <Download size={18} />
            Export
          </button>
          <Link className="btn-primary" to="/transactions/new">
            <Plus size={18} />
            Add
          </Link>
        </div>
      </div>

      <section className="card grid gap-3 p-4 md:grid-cols-5">
        <label className="relative md:col-span-2">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input className="input pl-10" placeholder="Search title or note" value={filters.search} onChange={(e) => updateFilter("search", e.target.value)} />
        </label>
        <select className="input" value={filters.category} onChange={(e) => updateFilter("category", e.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category._id} value={category.categoryName}>{category.categoryName}</option>
          ))}
        </select>
        <select className="input" value={filters.type} onChange={(e) => updateFilter("type", e.target.value)}>
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button className="btn-secondary" onClick={() => setFilters(initialFilters)}>Reset</button>
        <input className="input" type="date" value={filters.startDate} onChange={(e) => updateFilter("startDate", e.target.value)} />
        <input className="input" type="date" value={filters.endDate} onChange={(e) => updateFilter("endDate", e.target.value)} />
      </section>

      {loading ? <Loading label="Loading transactions" /> : <TransactionList transactions={transactions} onDelete={handleDelete} />}
    </div>
  );
};

export default Transactions;
