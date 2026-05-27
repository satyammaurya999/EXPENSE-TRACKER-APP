import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/axios";

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/categories");
      setCategories(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = async (categoryName) => {
    const { data } = await api.post("/categories", { categoryName });
    setCategories((current) => [...current, data].sort((a, b) => a.categoryName.localeCompare(b.categoryName)));
    toast.success("Category added");
    return data;
  };

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading, createCategory, refetch: fetchCategories };
};
