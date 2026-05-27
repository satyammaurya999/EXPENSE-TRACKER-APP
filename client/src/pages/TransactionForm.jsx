import { Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api/axios.js";
import Loading from "../components/common/Loading.jsx";
import { useCategories } from "../hooks/useCategories.js";
import { toInputDate } from "../utils/formatters.js";

const emptyForm = {
  title: "",
  amount: "",
  type: "expense",
  category: "",
  date: toInputDate(),
  note: ""
};

const TransactionForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { categories, createCategory } = useCategories();
  const [values, setValues] = useState(emptyForm);
  const [customCategory, setCustomCategory] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  const categoryOptions = useMemo(() => categories.map((item) => item.categoryName), [categories]);

  useEffect(() => {
    if (!isEditing) return;

    const loadTransaction = async () => {
      setLoading(true);
      try {
        const { data: transaction } = await api.get(`/transactions/${id}`);
        setValues({
          title: transaction.title,
          amount: transaction.amount,
          type: transaction.type,
          category: transaction.category,
          date: toInputDate(transaction.date),
          note: transaction.note || ""
        });
      } catch (error) {
        toast.error(error.response?.data?.message || error.message || "Could not load transaction");
        navigate("/transactions");
      } finally {
        setLoading(false);
      }
    };

    loadTransaction();
  }, [id, isEditing, navigate]);

  const handleChange = (key, value) => setValues((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      let category = values.category;
      if (category === "__custom__") {
        if (!customCategory.trim()) {
          toast.error("Enter a custom category name");
          setSaving(false);
          return;
        }
        const created = await createCategory(customCategory.trim());
        category = created.categoryName;
      }

      const payload = { ...values, amount: Number(values.amount), category };
      if (isEditing) {
        await api.put(`/transactions/${id}`, payload);
        toast.success("Transaction updated");
      } else {
        await api.post("/transactions", payload);
        toast.success("Transaction added");
      }
      navigate("/transactions");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save transaction");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading label="Loading transaction" />;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{isEditing ? "Edit transaction" : "Add transaction"}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Keep the details tidy so your charts stay meaningful.</p>
      </div>
      <form onSubmit={handleSubmit} className="card grid gap-5 p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label">Title</label>
          <input className="input mt-2" value={values.title} onChange={(e) => handleChange("title", e.target.value)} required maxLength={80} />
        </div>
        <div>
          <label className="label">Amount</label>
          <input className="input mt-2" type="number" min="0.01" step="0.01" value={values.amount} onChange={(e) => handleChange("amount", e.target.value)} required />
        </div>
        <div>
          <label className="label">Type</label>
          <select className="input mt-2" value={values.type} onChange={(e) => handleChange("type", e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div>
          <label className="label">Category</label>
          <select className="input mt-2" value={values.category} onChange={(e) => handleChange("category", e.target.value)} required>
            <option value="">Select category</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
            <option value="__custom__">Create custom category</option>
          </select>
        </div>
        <div>
          <label className="label">Date</label>
          <input className="input mt-2" type="date" value={values.date} onChange={(e) => handleChange("date", e.target.value)} required />
        </div>
        {values.category === "__custom__" && (
          <div className="sm:col-span-2">
            <label className="label">Custom category</label>
            <input className="input mt-2" value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} maxLength={40} />
          </div>
        )}
        <div className="sm:col-span-2">
          <label className="label">Note</label>
          <textarea className="input mt-2 min-h-28 resize-y" value={values.note} onChange={(e) => handleChange("note", e.target.value)} maxLength={400} />
        </div>
        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
          <Link className="btn-secondary" to="/transactions">Cancel</Link>
          <button className="btn-primary" disabled={saving}>
            <Save size={18} />
            {saving ? "Saving..." : "Save transaction"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
