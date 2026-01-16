export type RideTrackApiPayload = {
    orderId: string;
};

export type RideTrackApiResponse = {
    status: string;
    message: string;
    result?: {
        currentLocation: string;
    }
};