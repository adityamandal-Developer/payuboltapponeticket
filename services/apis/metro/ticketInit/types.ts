// INIT TICKET V2
export type InitMetroTicketV2ApiPayload = {
    itemName: string;
    startStation: string;
    destinationStation: string;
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
    ticketCount: number;
};
export type InitMetroTicketV2ApiResponse = {
    status: 'success' | 'error';
    message: string;
    transaction_id: string;
};
