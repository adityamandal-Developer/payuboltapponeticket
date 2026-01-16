// GET METRO FARE
export type GetMetroFaresApiPayload = {
    startStation: string;
    destinationStation: string;
    cityCode: string;
};
export type GetMetroFaresApiResponse = {
    status: 'success' | 'error';
    message: string;
    result: {
        itemName: string;
        maximumTicketAvi: number;
        cityCode: string;
        providers: {
            providerName: string;
            itemId: string;
            price: number;
            providerId: string;
            transaction_id: string;
            bpp_id: string;
            startStationName: string;
            destinationStationName: string;
            startStationCode: string;
            destinationStationCode: string;
        }[];
    }[];
};