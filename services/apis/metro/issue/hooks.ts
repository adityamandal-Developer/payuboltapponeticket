import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { CloseIssueApiPayload, CloseIssueApiResponse, GetAllMetroIssuesApiPayload, GetChatApiPayload, GetChatApiResponse, GetMetroIssueDetailsApiPayload, RaiseMetroTicketIssueApiPayload, RaiseMetroTicketIssueApiResponse, SendMessageApiPayload, SendMessageApiResponse } from "./types";
import { closeIssueApi, getAllMetroIssuesApi, getChatApi, getMetroIssueDetailsApi, raiseMetroTicketIssueApi, sendMessageApi } from "./apis";

// REQUEST RAISE ISSUE
export const useMutateRaiseMetroTicketIssue = (response: (data: RaiseMetroTicketIssueApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: RaiseMetroTicketIssueApiPayload) => raiseMetroTicketIssueApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: [""] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || 'Error Raising issue.'
                });
            }
        }
    })
}

// GET ALL METRO ISSUES
export const useFetchGetAllMetroIssues = (payload: Omit<GetAllMetroIssuesApiPayload, "page" | "limit">) => {
    return useInfiniteQuery({
        queryKey: ["getAllMetroIssuesApi", payload],
        queryFn: ({ pageParam }) => getAllMetroIssuesApi({ page: pageParam, limit: 10, ...payload }),
        initialPageParam: 1,
        getNextPageParam: lastPage => {
            if (lastPage.nextPage) {
                return lastPage.nextPage
            }
        }
    })
}

// GET ISSUE DETAILS
export const useFetchGetMetroIssueDetails = (payload: GetMetroIssueDetailsApiPayload) => {
    return useQuery({
        queryKey: ["getMetroIssueDetailsApi", payload],
        queryFn: () => getMetroIssueDetailsApi(payload)
    })
}

// SEND MESSAGES
export const useMutateSendMessage = (response: (data: SendMessageApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SendMessageApiPayload) => sendMessageApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["getChat"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || 'Error Raising issue.'
                });
            }
        }
    })
}

// GET CHAT
export const useFetchGetChat = (payload: GetChatApiPayload) => {
    const { issueId } = payload;

    return useQuery<GetChatApiResponse>({
        queryKey: ["getChat", issueId],
        queryFn: () => getChatApi(payload),
    });
};

// CLOSE ISSUE  
export const useMutateCloseIssue = (onSuccess: (data: CloseIssueApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: CloseIssueApiPayload) => closeIssueApi(payload),
        onSuccess: data => {
            if (data.status === 'success') {
                onSuccess(data);
                queryClient.invalidateQueries({ queryKey: ["getChat"] });
                queryClient.invalidateQueries({ queryKey: ["getMetroIssueDetailsApi"] });
                queryClient.invalidateQueries({ queryKey: ["getAllMetroIssuesApi"] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message || "Error closing issue"
                });
            }
        }
    })
}