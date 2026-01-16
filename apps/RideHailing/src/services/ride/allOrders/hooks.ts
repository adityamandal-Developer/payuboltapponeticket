import { useState } from "react";
import { getOrdersApi } from "./api";
import { consoleFunc } from "../../../utils/consoleFunc";

export const useGetOrders = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async (
    nextPage = 1,
    append = false
  ) => {
    if ((loading || isFetchingMore) && append) return;

    append ? setIsFetchingMore(true) : setLoading(true);
    setError(null);

    try {
      const res = await getOrdersApi({
        page: nextPage,
        limit: 5,
      });

      if (res?.status === "success") {
        const newData = res.result || [];
        setData((prev) => (append ? [...prev, ...newData] : newData));
        setHasMore(res?.meta?.hasMore ?? false);
        setPage(nextPage);
      } else {
        setHasMore(false);
        setError(res?.message || "Failed to fetch orders.");
      }
    } catch (e: any) {
      console.error("useGetOrders error:", e);
      setError(e?.message || "Unknown error occurred.");
    } finally {
      setIsFetchingMore(false);
      setLoading(false);
      setIsFetchingMore(false);
      setIsRefreshing(false);
    }
  };

  const mutate = () => fetchOrders(1, false);
  const fetchNextPage = () =>
    hasMore && fetchOrders(page + 1, true);
  const refreshOrders = () => {
    setIsRefreshing(true);
    fetchOrders( 1, false);
  };

  return {
    mutate,
    fetchNextPage,
    refreshOrders,
    loading,
    isFetchingMore,
    isRefreshing,
    data,
    error,
    hasMore,
  };
};
