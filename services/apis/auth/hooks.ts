import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DeleteUserApiResponse, LoginOtpSendApiPayload, LoginOtpSendApiResponse, LoginUserApiPayload, LoginUserApiResponse, LogoutApiResponse, RegisterUserApiPayload, RegisterUserApiResponse, SetFcmTokenPayload, SetFcmTokenResponse, SignUpOtpSendApiPayload, SignUpOtpSendApiResponse } from "./types";
import { deleteUserApi, loggedInUserApi, loginOtpSendApi, loginUserApi, logoutApi, registerUserApi, setFcmTokenApi, signUpOtpSendApi } from "./apis";
import Toast from "react-native-toast-message";

// SIGN UP OTP SEND
export const useMutateSignUpOtpSend = (response: (data: SignUpOtpSendApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SignUpOtpSendApiPayload) => signUpOtpSendApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: [""] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// REGISTER USER
export const useMutateRegisterUser = (response: (data: RegisterUserApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: RegisterUserApiPayload) => registerUserApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// LOGIN OTP SEND
export const useMutateLoginOtpSend = (response: (data: LoginOtpSendApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: LoginOtpSendApiPayload) => loginOtpSendApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: [""] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// LOGIN USER
export const useMutateLoginUser = (response: (data: LoginUserApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: LoginUserApiPayload) => loginUserApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// LOGIN USER
export const useFetchLoggedInUser = () => {
    return useQuery({
        queryKey: ["loggedInUserApi"],
        queryFn: loggedInUserApi
    })
}

// LOGOUT
export const useMutatelogout = (response: (data: LogoutApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => logoutApi(),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// DELETE USER
export const useMutateDeleteUser = (response: (data: DeleteUserApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => deleteUserApi(),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
                Toast.show({
                    type: "success",
                    text1: data.message
                });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

export const useMutateSetFcmToken = (response: (data: SetFcmTokenResponse) => void) => {
    return useMutation({
        mutationFn: (payload: SetFcmTokenPayload) => setFcmTokenApi(payload),
        onSuccess: data => {
            response(data);
        }
    })
}