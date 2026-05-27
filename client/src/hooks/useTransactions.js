import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/axios";

export const useTransactions = (filters = {}) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, value]) => Boolean(value))
      );
      const { data } = await api.get("/transactions", { params });
      setTransactions(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load transactions");
    } finally {
      setLoading(false);
    }
  }, [filters.category, filters.type, filters.startDate, filters.endDate, filters.search]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return { transactions, loading, refetch: fetchTransactions };
};
