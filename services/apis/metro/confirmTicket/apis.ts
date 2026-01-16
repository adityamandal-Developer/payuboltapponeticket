import { apiCall } from "../../../apiCall";
import { confirmMetroTicketApiPath } from "../../../apiRoutes";
import { ConfirmMetroTicketApiPayload, ConfirmMetroTicketApiResponse } from "./types";

export const confirmMetroTicketApi = async (payload: ConfirmMetroTicketApiPayload): Promise<ConfirmMetroTicketApiResponse> => {
    const data = await apiCall<ConfirmMetroTicketApiResponse, ConfirmMetroTicketApiPayload>("post", `${confirmMetroTicketApiPath}`, payload);
    return data;
}
