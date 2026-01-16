import { apiCall } from "../../../apiCall";
import { getMetroTicketStatusApiPath, isQrActiveApiPath } from "../../../apiRoutes";
import { GetMetroTicketStatusApiPayload, GetMetroTicketStatusApiResponse, isQrActiveApiPayload, isQrActiveApiResponse } from "./types";

// GET METRO TICKET STATUS
export const getMetroTicketStatusApi = async (payload: GetMetroTicketStatusApiPayload): Promise<GetMetroTicketStatusApiResponse> => {
    const data = await apiCall<GetMetroTicketStatusApiResponse, GetMetroTicketStatusApiPayload>("post", `${getMetroTicketStatusApiPath}`, payload);
    return data;
}

// IS QR ACTIVE STATUS
export const isQrActiveApi = async (payload: isQrActiveApiPayload): Promise<isQrActiveApiResponse> => {
    const data = await apiCall<isQrActiveApiResponse, isQrActiveApiPayload>("post", `${isQrActiveApiPath}`, payload);
    return data;
}