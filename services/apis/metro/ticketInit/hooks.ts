import { useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { InitMetroTicketV2ApiPayload, InitMetroTicketV2ApiResponse } from "./types";
import { initMetroTicketV2Api } from "./apis";

export const useMutateInitMetroTicketV2 = (response: (data: InitMetroTicketV2ApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: InitMetroTicketV2ApiPayload) => initMetroTicketV2Api(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getRecentTransactionsApi", "getAllTransactionsApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || 'Init ticket fail.'
                });
            }
        }
    })
}

