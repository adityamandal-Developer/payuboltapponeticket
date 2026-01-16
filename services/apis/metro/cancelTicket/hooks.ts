import { useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { HardCancelMetroTicketApiPayload, HardCancelMetroTicketApiResponse, SoftCancelMetroTicketApiPayload, SoftCancelMetroTicketApiResponse } from "./types";
import { hardCancelMetroTicketApi, softCancelMetroTicketApi } from "./apis";

// SOFT CANCEL METRO TICKET
export const useMutateSoftCancelMetroTicket = (response: (data: SoftCancelMetroTicketApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SoftCancelMetroTicketApiPayload) => softCancelMetroTicketApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getAllTransactionsApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// HARD CANCEL METRO TICKET
export const useMutateHardCancelMetroTicket = (response: (data: HardCancelMetroTicketApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: HardCancelMetroTicketApiPayload) => hardCancelMetroTicketApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getMetroTicketStatusApi", "getAllTransactionsApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}