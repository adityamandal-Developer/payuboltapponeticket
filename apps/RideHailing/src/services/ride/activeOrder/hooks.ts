import { useEffect, useState } from "react";
import { activeOrderApi, getOrderDetailsApi } from "./api";
import { GetOrderDetailsApiPayload, GetOrderDetailsApiResponse } from "./types";

export const useActiveOrder = () => {
  const [loading, setLoading] = useState(true);
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    const fetchActiveOrder = async () => {
      try {
        const response:any = await activeOrderApi();
        if (response?.status === "success" && response?.OrderId) {
          setOrderId(response.OrderId);
        }
      } catch (err) {
        console.error("Failed to fetch active order:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActiveOrder();
  }, []);

  return { loading, orderId };
};


export const useGetOrderDetails = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<GetOrderDetailsApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mutate = async (payload: GetOrderDetailsApiPayload, onResponse?: (data: GetOrderDetailsApiResponse) => void) => {
        setLoading(true);
        setError(null);
        try {
            const res = await getOrderDetailsApi(payload);
            setData(res);
            if (onResponse) onResponse(res);
            if (res.status !== "success") {
                setError(res.message || "Error fetching order details.");
            }
        } catch (e: any) {
            setError(e?.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    return { mutate, loading, data, error };
};
