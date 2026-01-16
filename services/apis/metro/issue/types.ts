// RAISE ISSUE
export type RaiseMetroTicketIssueApiPayload = {
    transaction_id: string;
    orders: {
        transaction_id: string;
        category: string;
        sub_category: string;
        short_desc: string;
        long_desc: string;
    }[];
};
export type RaiseMetroTicketIssueApiResponse = {
    status: "success" | "error";
    message: string;
};

// GET ALL ISSUES
export type GetAllMetroIssuesApiPayload = {
    status?: string;
    page: number;
    limit: number;
};
export type GetAllMetroIssuesApiResponse = {
    status: "success" | "error";
    message: string;
    nextPage: null | number;
    allIssues: {
        _id: string;
        issueCount: number;
        createdAt: string;
        status: string;
        startStation: string;
        destinationStation: string;
        orderCount: number;
        totalTicketsPerOrder: number;
    }[];
};

// GET ISSUE DETAILS
export type GetMetroIssueDetailsApiPayload = {
    transaction_id: string;
};
export type GetMetroIssueDetailsApiResponse = {
    status: "success" | "error";
    message: string;
    issue: {
        issueId: string;
        issue_id: string;
        transaction_id: string;
        category: {
            value: string;
            label: string;
        },
        sub_category: {
            key: string;
            value: string;
        },
        short_desc: string;
        long_desc: string;
        status: string;
        statusFlow: {
            status: string;
            description: string;
        }[];
        statusFlowSeller: {
            status: string;
            updatedAt: string;
            updatedBy: string;
        }[];
        startStationName: string;
        destinationStationName: string;
    }[]
};

// Payload and Response Types for Get Chat
export interface GetChatApiPayload {
    issueId: string;
}

export interface GetChatApiResponse {
    status: "success" | "error";
    message: string;
    chat: {
        sender: string;
        message: string;
    }[];
}

// Payload and Response Types for send message
export interface SendMessageApiPayload {
    issueId: string;
    message: string;
}

export interface SendMessageApiResponse {
    status: "success" | "error";
    message: string;
}

// CLOSE ISSUE
export type CloseIssueApiPayload = {
    transaction_id: string;
    rating: string;
}
export type CloseIssueApiResponse = {
    status: 'success' | 'error';
    message: string;
}