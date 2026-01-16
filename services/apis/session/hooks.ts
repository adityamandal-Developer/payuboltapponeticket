import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EndSessionApiPayload, EndSessionApiResponse, StartSessionApiPayload, StartSessionApiResponse } from "./types";
import { endSessionApi, startSessionApi } from "./apis";
import Toast from "react-native-toast-message";

// START SESSION
export const useMutateStartSession = (response: (data: StartSessionApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: StartSessionApiPayload) => startSessionApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: [""] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// END SESSION
export const useMutateEndSession = (response: (data: EndSessionApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: EndSessionApiPayload) => endSessionApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: [""] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}