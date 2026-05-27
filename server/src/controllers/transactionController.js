import Transaction from "../models/Transaction.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const buildTransactionQuery = (userId, queryParams) => {
  const { category, type, startDate, endDate, search } = queryParams;
  const query = { userId };

  if (category) query.category = category;
  if (type) query.type = type;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { note: { $regex: search, $options: "i" } }
    ];
  }

  return query;
};

export const getTransactions = asyncHandler(async (req, res) => {
  const query = buildTransactionQuery(req.user._id, req.query);
  const transactions = await Transaction.find(query).sort({ date: -1 });
  res.json(transactions);
});

export const getTransactionById = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    userId: req.user._id
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  res.json(transaction);
});

export const createTransaction = asyncHandler(async (req, res) => {
  const { title, amount, type, category, note, date } = req.body;

  if (!title || !amount || !type || !category || !date) {
    res.status(400);
    throw new Error("Title, amount, type, category, and date are required");
  }

  const transaction = await Transaction.create({
    userId: req.user._id,
    title,
    amount,
    type,
    category,
    note,
    date
  });

  res.status(201).json(transaction);
});

export const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    userId: req.user._id
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  const fields = ["title", "amount", "type", "category", "note", "date"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) transaction[field] = req.body[field];
  });

  const updated = await transaction.save();
  res.json(updated);
});

export const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  res.json({ message: "Transaction deleted" });
});

export const getTransactionSummary = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id });

  const totals = transactions.reduce(
    (acc, item) => {
      if (item.type === "income") acc.income += item.amount;
      if (item.type === "expense") acc.expenses += item.amount;
      return acc;
    },
    { income: 0, expenses: 0 }
  );

  res.json({
    income: totals.income,
    expenses: totals.expenses,
    balance: totals.income - totals.expenses
  });
});
