import { apiCall } from "../../../apiCall";
import { initMetroTicketV2ApiPath } from "../../../apiRoutes";
import { InitMetroTicketV2ApiPayload, InitMetroTicketV2ApiResponse } from "./types";

// REQUEST METRO INIT TICKET
export const initMetroTicketV2Api = async (payload: InitMetroTicketV2ApiPayload): Promise<InitMetroTicketV2ApiResponse> => {
    const data = await apiCall<InitMetroTicketV2ApiResponse, InitMetroTicketV2ApiPayload>("post", `${initMetroTicketV2ApiPath}`, payload);
    return data;
}
