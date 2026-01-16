import { apiCall } from "../../apiCall";
import { getAppVersionApiPath } from "../../apiRoutes";
import { GetAppVersionApiPayload, GetAppVersionApiResponse } from "./types";

export const getAppVersionApi = async (payload: GetAppVersionApiPayload): Promise<GetAppVersionApiResponse> => {
    const { platform } = payload;
    const data = await apiCall<GetAppVersionApiResponse>("post", `${getAppVersionApiPath}/${platform}`);
    return data;
};
