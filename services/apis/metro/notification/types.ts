export type GetNotificationsApiPayload = {
    page: number;
    limit: number;
};
export type GetNotificationsApiResponse = {
    status: "success" | "error";
    message: string;
    nextPage: null | number;
    notifications?: {
        _id: string;
        type: string;
        title: string;
        body: string;
        createdAt: string;
    }[];
};