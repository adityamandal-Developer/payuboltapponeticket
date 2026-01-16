// START SESSION
export type StartSessionApiPayload = {
    sessionId: string;
};
export type StartSessionApiResponse = {
    status: 'success' | 'error';
    message: string;
};

// END SESSION
export type EndSessionApiPayload = {
    sessionId: string;
};
export type EndSessionApiResponse = {
    status: 'success' | 'error';
    message: string;
};