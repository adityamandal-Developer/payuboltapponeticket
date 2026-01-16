import { useQuery } from "@tanstack/react-query";
import { GetMetroTicketStatusApiPayload, isQrActiveApiPayload } from "./types";
import { getMetroTicketStatusApi, isQrActiveApi } from "./apis";

// REQUEST METRO TICKET STATUS
export const useFetchgetMetroTicketStatus = (payload: GetMetroTicketStatusApiPayload) => {
    return useQuery({
        queryKey: ["getMetroTicketStatusApi", payload],
        queryFn: () => getMetroTicketStatusApi(payload)
    })
}

// REQUEST QR ACTIVE STATUS
export const useFetchisQrActive = (payload: isQrActiveApiPayload) => {
    return useQuery({
        queryKey: ["getMetroTicketStatusApi", payload],
        queryFn: () => isQrActiveApi(payload)
    })
}