import express from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransactionById,
  getTransactionSummary,
  getTransactions,
  updateTransaction
} from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/summary", getTransactionSummary);
router.route("/").get(getTransactions).post(createTransaction);
router.route("/:id").get(getTransactionById).put(updateTransaction).delete(deleteTransaction);

export default router;
