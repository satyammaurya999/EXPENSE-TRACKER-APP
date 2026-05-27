import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [80, "Title cannot exceed 80 characters"]
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than zero"]
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: [true, "Transaction type is required"]
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true
    },
    note: {
      type: String,
      trim: true,
      maxlength: [400, "Note cannot exceed 400 characters"],
      default: ""
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now
    }
  },
  { timestamps: true }
);

transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ title: "text", note: "text" });

export default mongoose.model("Transaction", transactionSchema);
