import { apiCall } from "../../apiCall";
import { updateUserApiPath } from "../../apiRoutes";
import { UpdateUserApiPayload, UpdateUserApiResponse } from "./types";

// UPDATE USER
export const updateUserApi = async (payload: UpdateUserApiPayload): Promise<UpdateUserApiResponse> => {
    const data = await apiCall<UpdateUserApiResponse, UpdateUserApiPayload>("post", `${updateUserApiPath}`, payload);
    return data;
}