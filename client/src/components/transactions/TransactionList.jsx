import { format } from "date-fns";
import { Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/formatters";

const TransactionList = ({ transactions, onDelete, compact = false }) => {
  if (!transactions.length) {
    return (
      <div className="card p-8 text-center">
        <p className="font-semibold text-slate-700 dark:text-slate-200">No transactions yet</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add your first income or expense to start tracking.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-100/70 dark:bg-slate-800/60">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">Title</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">Category</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">Date</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase text-slate-500">Amount</th>
              {!compact && <th className="px-4 py-3 text-right text-xs font-bold uppercase text-slate-500">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {transactions.map((item) => (
              <tr key={item._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  {item.note && <p className="mt-1 max-w-sm truncate text-xs text-slate-500 dark:text-slate-400">{item.note}</p>}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{format(new Date(item.date), "MMM d, yyyy")}</td>
                <td className={`px-4 py-3 text-right font-bold ${item.type === "income" ? "text-mint" : "text-coral"}`}>
                  {item.type === "income" ? "+" : "-"}
                  {formatCurrency(item.amount)}
                </td>
                {!compact && (
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link className="icon-btn" to={`/transactions/${item._id}/edit`} aria-label="Edit transaction">
                        <Edit size={16} />
                      </Link>
                      <button className="icon-btn text-coral" onClick={() => onDelete(item._id)} aria-label="Delete transaction">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
