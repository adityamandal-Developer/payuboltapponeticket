import { useState } from "react";
import { RideTrackApiPayload, RideTrackApiResponse } from "./types";
import { rideTrackApi } from "./apis";

export const useRideTrack = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<RideTrackApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mutate = async (payload: RideTrackApiPayload, onResponse?: (data: RideTrackApiResponse) => void) => {
        setLoading(true);
        setError(null);
        try {
            const res = await rideTrackApi(payload);
            setData(res);
            if (onResponse) onResponse(res);
            // on successful we can call init, and on its success we can call confirm as we would have name n number saved in context
            if (res.status !== "success") {
                setError(res.message || "Error fetching providers.");
            }
        } catch (e: any) {
            setError(e?.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    return { mutate, loading, data, error };
};
