import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMetroProvidersApi, requestMetroProvidersApi } from "./apis";
import Toast from "react-native-toast-message";
import { GetMetroProvidersApiPayload, RequestMetroProvidersApiPayload, RequestMetroProvidersApiResponse } from "./types";

// SIGN UP OTP SEND
export const useMutateRequestMetroProviders = (response: (data: RequestMetroProvidersApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: RequestMetroProvidersApiPayload) => requestMetroProvidersApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getMetroProvidersApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || 'Error fetching providers.'
                });
            }
        }
    })
}

// GET METRO APP PROVIDERS
export const useFetchGetMetroProviders = (payload: GetMetroProvidersApiPayload) => {
    return useQuery({
        queryKey: ["getMetroProvidersApi", payload],
        queryFn: () => getMetroProvidersApi(payload)
    })
}