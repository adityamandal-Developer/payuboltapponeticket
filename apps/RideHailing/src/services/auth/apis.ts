import { apiCall } from "../apiCall";
import { loginUserApiPath, setFcmTokenApiPath } from "../apiRoutes";
import { LoginUserApiPayload, LoginUserApiResponse, SetFcmTokenApiPayload, SetFcmTokenApiResponse } from "./types";


// LOGIN USER
export const loginUserApi = async (payload: LoginUserApiPayload): Promise<LoginUserApiResponse> => {
    const data = await apiCall<LoginUserApiResponse, LoginUserApiPayload>("post", `${loginUserApiPath}`, payload);
    return data;
}

export const setFcmTokenApi = async (payload: SetFcmTokenApiPayload): Promise<SetFcmTokenApiResponse> => {
    const data = await apiCall<SetFcmTokenApiResponse, SetFcmTokenApiPayload>("post", `${setFcmTokenApiPath}`, payload);
    return data;
}