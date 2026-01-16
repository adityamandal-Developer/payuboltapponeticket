// UPDATE USER
export type UpdateUserApiPayload = {
    name?: string;
    email?: string;
    gender?: string;
};
export type UpdateUserApiResponse = {
    status: 'success' | 'error';
    message: string;
};