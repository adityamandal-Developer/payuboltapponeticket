import { apiCall } from "../../../apiCall";
import { getNotificationsApiPath } from "../../../apiRoutes";
import { GetNotificationsApiPayload, GetNotificationsApiResponse } from "./types";

// CREATE PAYMENT
export const getNotificationsApi = async (payload: GetNotificationsApiPayload): Promise<GetNotificationsApiResponse> => {
    const data = await apiCall<GetNotificationsApiResponse, GetNotificationsApiPayload>("post", `${getNotificationsApiPath}`, payload);
    return data;
}