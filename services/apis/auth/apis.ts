import { apiCall } from "../../apiCall";
import { deleteUserApiPath, loggedInUserApiPath, loginOtpSendApiPath, loginUserApiPath, logoutApiPath, registerUserApiPath, setFcmTokenPath, signUpOtpSendApiPath } from "../../apiRoutes";
import { DeleteUserApiResponse, LoggedInUserApiResponse, LoginOtpSendApiPayload, LoginOtpSendApiResponse, LoginUserApiPayload, LoginUserApiResponse, RegisterUserApiPayload, RegisterUserApiResponse, SetFcmTokenPayload, SetFcmTokenResponse, SignUpOtpSendApiPayload, SignUpOtpSendApiResponse } from "./types";

// SIGN UP OTP SEND
export const signUpOtpSendApi = async (payload: SignUpOtpSendApiPayload): Promise<SignUpOtpSendApiResponse> => {
    const data = await apiCall<SignUpOtpSendApiResponse, SignUpOtpSendApiPayload>("post", `${signUpOtpSendApiPath}`, payload);
    return data;
}
// REGISTER USER
export const registerUserApi = async (payload: RegisterUserApiPayload): Promise<RegisterUserApiResponse> => {
    const data = await apiCall<RegisterUserApiResponse, RegisterUserApiPayload>("post", `${registerUserApiPath}`, payload);
    return data;
}

// LOGIN OTP SEND
export const loginOtpSendApi = async (payload: LoginOtpSendApiPayload): Promise<LoginOtpSendApiResponse> => {
    const data = await apiCall<LoginOtpSendApiResponse, LoginOtpSendApiPayload>("post", `${loginOtpSendApiPath}`, payload);
    return data;
}

// LOGIN USER
export const loginUserApi = async (payload: LoginUserApiPayload): Promise<LoginUserApiResponse> => {
    const data = await apiCall<LoginUserApiResponse, LoginUserApiPayload>("post", `${loginUserApiPath}`, payload);
    return data;
}

// LOGGED IN USER
export const loggedInUserApi = async (): Promise<LoggedInUserApiResponse> => {
    const data = await apiCall<LoggedInUserApiResponse>("post", `${loggedInUserApiPath}`);
    return data;
}

// LOGGED IN USER
export const logoutApi = async (): Promise<LoggedInUserApiResponse> => {
    const data = await apiCall<LoggedInUserApiResponse>("post", `${logoutApiPath}`);
    return data;
}

// DELETE USER
export const deleteUserApi = async (): Promise<DeleteUserApiResponse> => {
    const data = await apiCall<DeleteUserApiResponse>("post", `${deleteUserApiPath}`);
    return data;
}

// SET FCM TOKEN
export const setFcmTokenApi = async (payload: SetFcmTokenPayload): Promise<SetFcmTokenResponse> => {
    const data = await apiCall<SetFcmTokenResponse, SetFcmTokenPayload>("post", `${setFcmTokenPath}`, payload);
    return data;
}