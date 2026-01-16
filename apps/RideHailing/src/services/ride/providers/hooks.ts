import { useState } from "react";
import { getRideProvidersApi } from "./apis";
import { GetRideProvidersApiPayload, GetRideProvidersApiResponse } from "./types";

export const useRequestRideProviders = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<GetRideProvidersApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [title, setTitle] = useState<string | null>(null);

    const mutate = async (payload: GetRideProvidersApiPayload, onResponse?: (data: GetRideProvidersApiResponse) => void) => {
        setLoading(true);
        setError(null);
        setTitle(null);
        try {
            const res = await getRideProvidersApi(payload);
            setData(res);
            if (onResponse) onResponse(res);
            // on successful we can call init, and on its success we can call confirm as we would have name n number saved in context
            if (res.status !== "success") {
                setTitle(res.title);
                setError(res.message || "Error fetching providers.");
            }
        } catch (e: any) {
            setTitle(e.title);
            setError(e?.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    return { mutate, loading, data, title, error };
};
