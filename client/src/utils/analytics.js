import { format } from "date-fns";

export const buildSummary = (transactions) =>
  transactions.reduce(
    (acc, item) => {
      if (item.type === "income") acc.income += Number(item.amount);
      if (item.type === "expense") acc.expenses += Number(item.amount);
      acc.balance = acc.income - acc.expenses;
      return acc;
    },
    { income: 0, expenses: 0, balance: 0 }
  );

export const monthlySpending = (transactions) => {
  const months = {};
  transactions.forEach((item) => {
    const key = format(new Date(item.date), "MMM yyyy");
    if (!months[key]) months[key] = { month: key, income: 0, expenses: 0 };
    if (item.type === "income") months[key].income += Number(item.amount);
    if (item.type === "expense") months[key].expenses += Number(item.amount);
  });
  return Object.values(months).slice(-6);
};

export const categoryBreakdown = (transactions) => {
  const expenseTransactions = transactions.filter((item) => item.type === "expense");
  const source = expenseTransactions.length ? expenseTransactions : transactions;
  const categories = {};
  source.forEach((item) => {
    categories[item.category] = (categories[item.category] || 0) + Number(item.amount);
  });
  return Object.entries(categories)
    .map(([name, value]) => ({ name, value }));
};

export const exportTransactionsToCsv = (transactions) => {
  const header = ["Title", "Amount", "Type", "Category", "Date", "Note"];
  const rows = transactions.map((item) => [
    item.title,
    item.amount,
    item.type,
    item.category,
    new Date(item.date).toLocaleDateString(),
    item.note || ""
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
};
