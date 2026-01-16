// SOFT CANCEL METRO TICKET
export type SoftCancelMetroTicketApiPayload = {
    transaction_id: string;
};
export type SoftCancelMetroTicketApiResponse = {
    status: 'success' | 'error';
    message: string;
    result: {
        cancellationCharges: number;
        totalPrice: number;
    }
};

// HARD CANCEL METRO TICKET
export type HardCancelMetroTicketApiPayload = {
    transaction_id: string;
};
export type HardCancelMetroTicketApiResponse = {
    status: 'success' | 'error';
    message: string;
};