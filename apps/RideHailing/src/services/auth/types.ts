export type LoginUserApiPayload = {
    name: string;
        contact: number;
        email?: string;
        key: string;
}

export type LoginUserApiResponse = {
    status: string;
    message: string;
    authToken?: string;
}

export type SetFcmTokenApiPayload = {
    fcmToken: string;
};

export type SetFcmTokenApiResponse = {
    status: 'success' | 'error';
    message: string;
}