// GET RIDE PROVIDERS
export type GetRideProvidersApiPayload = {
    location: {
        start: string;
        end: string;
    };
};
export type GetRideProvidersApiResponse = {
    status: string;
    title: string;
    message: string;
    result: {
        transaction_id: string;
        pickup_cordinates: string;
        pickup_address: string;
        dropoff_cordinates: string;
        dropoff_address: string;
        vehicles: {
            category: string;
            updatedCategory: string;
            items: {
                itemId: string;
                providerId: string;
                bpp_id: string;
                name: string;
                capacity: string;
                variant: string;
                image: string;
                eta: string;
                price: {
                    currency: string;
                    value: string;
                    minimum_value: string;
                    maximum_value: string;
                }
            }[];
        }[];
    }
};