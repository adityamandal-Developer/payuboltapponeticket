// REQUEST METRO PROVIDERS
export type RequestMetroProvidersApiPayload = {
    cityCode: string;
};
export type RequestMetroProvidersApiResponse = {
    status: 'success' | 'error',
    message: string;
    transaction_id: string;
};

// GET METRO PROVIDERS
export type GetMetroProvidersApiPayload = {
    transaction_id: string;
};
export type GetMetroProvidersApiResponse = {
    status: 'success' | 'error',
    message: string;
    providers: {
        bpp_id: string;
        bpp_uri: string;
        metroImg: string;
        name: string;
        stops: {
            name: string;
            code: string;
        }[];
    }[];
};