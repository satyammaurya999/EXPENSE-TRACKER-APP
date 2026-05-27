import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    categoryName: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      maxlength: [40, "Category name cannot exceed 40 characters"]
    }
  },
  { timestamps: true }
);

categorySchema.index({ userId: 1, categoryName: 1 }, { unique: true });

export default mongoose.model("Category", categorySchema);
