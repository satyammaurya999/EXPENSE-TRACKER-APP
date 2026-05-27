import Category from "../models/Category.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ userId: req.user._id }).sort({
    categoryName: 1
  });
  res.json(categories);
});

export const createCategory = asyncHandler(async (req, res) => {
  const { categoryName } = req.body;

  if (!categoryName?.trim()) {
    res.status(400);
    throw new Error("Category name is required");
  }

  const category = await Category.create({
    userId: req.user._id,
    categoryName: categoryName.trim()
  });

  res.status(201).json(category);
});
