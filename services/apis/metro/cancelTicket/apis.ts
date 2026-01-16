import { consoleFunc } from "../../../../utils/consoleFunc";
import { apiCall } from "../../../apiCall";
import { hardCancelMetroTicketApiPath, softCancelMetroTicketApiPath } from "../../../apiRoutes";
import { HardCancelMetroTicketApiPayload, HardCancelMetroTicketApiResponse, SoftCancelMetroTicketApiPayload, SoftCancelMetroTicketApiResponse } from "./types";

// SOFT CANCEL METRO TICKET
export const softCancelMetroTicketApi = async (payload: SoftCancelMetroTicketApiPayload): Promise<SoftCancelMetroTicketApiResponse> => {
    const data = await apiCall<SoftCancelMetroTicketApiResponse, SoftCancelMetroTicketApiPayload>("post", `${softCancelMetroTicketApiPath}`, payload);
    return data;
}

// HARD CANCEL METRO TICKET
export const hardCancelMetroTicketApi = async (payload: HardCancelMetroTicketApiPayload): Promise<HardCancelMetroTicketApiResponse> => {
    const data = await apiCall<HardCancelMetroTicketApiResponse, HardCancelMetroTicketApiPayload>("post", `${hardCancelMetroTicketApiPath}`, payload);
    return data;
}