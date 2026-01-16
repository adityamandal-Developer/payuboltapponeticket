import { apiCall } from "../../apiCall";
import { endSessionApiPath, startSessionApiPath } from "../../apiRoutes";
import { EndSessionApiPayload, EndSessionApiResponse, StartSessionApiPayload, StartSessionApiResponse } from "./types";

// START SESSION
export const startSessionApi = async (payload: StartSessionApiPayload): Promise<StartSessionApiResponse> => {
    const data = await apiCall<StartSessionApiResponse, StartSessionApiPayload>("post", `${startSessionApiPath}`, payload);
    return data;
}

// END SESSION
export const endSessionApi = async (payload: EndSessionApiPayload): Promise<EndSessionApiResponse> => {
    const data = await apiCall<EndSessionApiResponse, EndSessionApiPayload>("post", `${endSessionApiPath}`, payload);
    return data;
}