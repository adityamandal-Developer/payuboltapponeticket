import { useState } from "react";
import { getRideProvidersApi } from "./apis";
import { RideSelectApiPayload, RideSelectApiResponse } from "./types";

export const useSelectRide = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<RideSelectApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [title, setTitle] = useState<string | null>(null);

    const mutate = async (payload: RideSelectApiPayload, onResponse?: (data: RideSelectApiResponse) => void) => {
        setLoading(true);
        setError(null);
        setTitle(null);
        try {
            const res = await getRideProvidersApi(payload);
            setData(res);
            if (onResponse) onResponse(res);
            if (res.status !== "success") {
                setTitle(res.title);
                setError(res.message || "Error fetching providers.");
            }
        } catch (e: any) {
            setTitle(e.title || null);
            setError(e?.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    return { mutate, loading, data, error, title };
};
