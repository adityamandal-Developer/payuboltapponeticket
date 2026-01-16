export const categories = [
    { value: "ORDER", label: "Order" },
    { value: "PAYMENT", label: "Payment" },
    { value: "FULFILLMENT", label: "Fulfillment" },
];

export const subCategories: any = {
    ORDER: [
        { key: "ORD101", value: "Ticket not generated" }
    ],
    PAYMENT: [
        { key: "PMT101", value: "Refund not received" },
        { key: "PMT102", value: "Amount deducted but payment failed" },
        // { key: "PMT103", value: "Overpaid (RSF)" },
        // { key: "PMT104", value: "Not paid (RSF)" },
        // { key: "PMT105", value: "Partially paid (RSF)" },
        // { key: "PMT106", value: "Delayed payment (RSF)" },
    ],
    FULFILLMENT: [
        { key: "FLM101", value: "Ticket not working" },
        { key: "FLM102", value: "Unable to cancel the ticket" },
        { key: "FLM103", value: "Unable to modifying ticket details" },
        { key: "FLM104", value: "Ticket not working - due to To & fro mismatch" }
    ],

};