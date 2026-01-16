import { CheckoutOptions } from "react-native-razorpay";

// CREATE PAYMENT
export type CreatePaymentApiPayload = {
    transaction_id: string;
    amount: number;
    gateway?: "BOLT" | "PG";
};
export type CreatePaymentApiResponse = {
    status: 'success' | 'error';
    message: string;
    type: "BOLT";
    payment: CheckoutOptions | any;
};

// VERIFY PAYMENT
export type VerifyPaymentApiPayload = {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}
export type VerifyPaymentApiResponse = {
    status: "success" | "error";
    message: string;
    payment: {
        transaction_id: string;
    }
}

// ERROR PAYMENT
export type ErrorPaymentApiPayload = {
    order_id: string;
    error: any;

};
export type ErrorPaymentApiResponse = {
    status: 'success' | 'error';
    message: string;
};