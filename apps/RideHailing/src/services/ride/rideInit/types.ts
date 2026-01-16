export type RideStatusApiPayload = {
  // bpp_id: string;
  // transaction_id: string;
  // provider_id: string;
  orderId: string;
};

export type RideStatusApiResponse = {
  status: "success" | "error";
  message?: string;
  result?: any;
};

export type RideCancelApiPayload ={
  cancellation_reason_id:string,
  orderId: string;
  type: string;
}
