// REQUEST METRO STATUS TICKET
export type GetMetroTicketStatusApiPayload = {
    transaction_id: string;
};
export type GetMetroTicketStatusApiResponse = {
    status: 'success' | 'error';
    message: string;
    result: {
        _id: string;
        status: string;
        startStation: string;
        destinationStation: string;
        ticketCount: number;
        totalPrice: number;
        itemName: string;
        routes?: ({
            station_name: string;
            type: string;
            instructions: string;
            lineColor: string;
        } | string)[];
        multipleProviders: boolean;
        isCancellationAvilable: boolean;
        cancellationCharges?: number;
        refundAmount?: number;
        createdAt: string;
        billingDetails: {
            name: string;
            email: string;
            phone: string;
            status: string;
        },
        line: string;
        tickets: {
            _id: string;
            transaction_id: string;
            startStation: string;
            destinationStation: string;
            qrCodeToken: string;
            validTill: string;
            status: string;
            ticketId: string;
            line: string;
            lineColors: string[];
        }[][];
    }
};

// REQUEST QR ACTIVE STATUS
export type isQrActiveApiPayload = {
};
export type isQrActiveApiResponse = {
    status: 'success' | 'error';
    message: string;
    isActive: boolean;
};