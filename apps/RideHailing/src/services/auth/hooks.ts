import { useState } from "react";
import { LoginUserApiPayload, LoginUserApiResponse, SetFcmTokenApiPayload, SetFcmTokenApiResponse } from "./types";
import { loginUserApi, setFcmTokenApi } from "./apis";

export const useLoginUser = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<LoginUserApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mutate = async (payload: LoginUserApiPayload, onResponse?: (data: LoginUserApiResponse) => void) => {
        setLoading(true);
        setError(null);
        try {
            const res = await loginUserApi(payload);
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

export const useSetFcmToken = () => {
    const [loading, setLoading] = useState(false); // should come from context to manage global loading state
    const [data, setData] = useState<SetFcmTokenApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mutate = async (payload: SetFcmTokenApiPayload, onResponse?: (data: SetFcmTokenApiResponse) => void) => {
        setLoading(true);
        setError(null);
        try {
            const res = await setFcmTokenApi(payload);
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