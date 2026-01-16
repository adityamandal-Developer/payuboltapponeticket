// GET RIDE PROVIDERS
// export type RideSelectApiPayload = {
//     bpp_uri: string;
//     bpp_id: string;
//     transaction_id: string;
//     selectedProvider: string;
//     selectedItems: Array<{
//         id: string;
//     }>;
//     selectedFulfillments: Array<{
//         id: string;
//     }>;
// };

export type RideSelectApiPayload = {
  bpp_id: string;
  transaction_id: string;
  selectedProvider: string;
  selectedItems: string[];
};

export type RideSelectApiResponse = {
    status: string;
    message: string;
    title: string;
    result?: {
        OrderId: string;
    };
};