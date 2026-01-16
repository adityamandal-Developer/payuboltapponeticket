import { convertToQueryString } from "../../../../utils/queryString";
import { apiCall } from "../../../apiCall";
import { closeIssueApiPath, getAllMetroIssuesApiPath, getChatApiPath, getMetroIssueDetailsApiPath, raiseMetroTicketIssueApiPath, sendMessageApiPath } from "../../../apiRoutes";
import { CloseIssueApiPayload, CloseIssueApiResponse, GetAllMetroIssuesApiPayload, GetAllMetroIssuesApiResponse, GetChatApiPayload, GetChatApiResponse, GetMetroIssueDetailsApiPayload, GetMetroIssueDetailsApiResponse, RaiseMetroTicketIssueApiPayload, RaiseMetroTicketIssueApiResponse, SendMessageApiPayload, SendMessageApiResponse } from "./types";

// RAISE ISSUE
export const raiseMetroTicketIssueApi = async (payload: RaiseMetroTicketIssueApiPayload): Promise<RaiseMetroTicketIssueApiResponse> => {
    const data = await apiCall<RaiseMetroTicketIssueApiResponse, RaiseMetroTicketIssueApiPayload>("post", `${raiseMetroTicketIssueApiPath}`, payload);
    return data;
}

// GET ALL METRO ISSUES
export const getAllMetroIssuesApi = async (payload: GetAllMetroIssuesApiPayload): Promise<GetAllMetroIssuesApiResponse> => {
    const data = await apiCall<GetAllMetroIssuesApiResponse>("post", `${getAllMetroIssuesApiPath}?${convertToQueryString(payload)}`);
    return data;
}

// GET METRO ISSUE DETAILS
export const getMetroIssueDetailsApi = async (payload: GetMetroIssueDetailsApiPayload): Promise<GetMetroIssueDetailsApiResponse> => {
    const { transaction_id } = payload;
    const data = await apiCall<GetMetroIssueDetailsApiResponse>("post", `${getMetroIssueDetailsApiPath}/${transaction_id}`);
    return data;
}

// GET CHAT
export const getChatApi = async (payload: GetChatApiPayload): Promise<GetChatApiResponse> => {
    const { issueId, ...queryParams } = payload;
    const data = await apiCall<GetChatApiResponse>("post", `${getChatApiPath}/${issueId}?${convertToQueryString(queryParams)}`);
    return data;
};

// SEND MESSAGE API
export const sendMessageApi = async (payload: SendMessageApiPayload): Promise<SendMessageApiResponse> => {
    const { issueId, message } = payload;
    const data = await apiCall<SendMessageApiResponse, { message: string }>(
        "post",
        `${sendMessageApiPath}/${issueId}`,
        { message }
    );
    return data;
};

// CLOSE ISSUE
export const closeIssueApi = async (payload: CloseIssueApiPayload): Promise<CloseIssueApiResponse> => {
    const data = await apiCall<CloseIssueApiResponse, CloseIssueApiPayload>("post", `${closeIssueApiPath}`, payload);
    return data;
};