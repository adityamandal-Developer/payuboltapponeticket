// GET ALL TRANSACTIONS
export type GetAllTransactionsApiPayload = {
    status?: string;
    cityCode?: string;
    page: number;
    limit: number;
};
export type GetAllTransactionsApiResponse = {
    status: 'success' | 'error';
    message: string;
    nextPage: null | number;
    transactions: {
        city: any;
        _id: string;
        type: string;
        flowType: string;
        status: string;
        startStation: string;
        destinationStation: string;
        ticketCount: number;
        totalPrice: number;
        updatedAt: string;
        createdAt: string;
    }[];
};

// GET RECENT TRANSACTIONS
export type GetRecentTransactionsApiPayload = {
    cityCode: string;
    page: number;
    limit: number;
};
export type GetRecentTransactionsApiResponse = {
    status: 'success' | 'error';
    message: string;
    nextPage: null | number;
    result: {
        startStation: string;
        destinationStation: string;
        createdAt: string;
    }[];
};