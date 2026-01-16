import { useMutation, useQueryClient } from "@tanstack/react-query";
import { confirmMetroTicketApi } from "./apis";
import { ConfirmMetroTicketApiPayload, ConfirmMetroTicketApiResponse } from "./types";
import Toast from "react-native-toast-message";

export const useMutateConfirmMetroTicket = (response: (data: ConfirmMetroTicketApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: ConfirmMetroTicketApiPayload) => confirmMetroTicketApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getRecentTransactionsApi", "getAllTransactionsApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || 'Confirm ticket fail.'
                });
            }
        }
    })
}
