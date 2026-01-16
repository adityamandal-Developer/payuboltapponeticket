export type GetOrderDetailsApiPayload = {
    id: string;
};
export type GetOrderDetailsApiResponse = {
    status: "success" | "error";
    message: string;
    result?: {
        "OrderId": string;
        "OrderStatus": string;
        "_id": string;
        "created_at": string;
        "driverDetail": {
            "contact": {
                "phone": string;
            },
            "person": {
                "name": string;

            }
            image: string;
        },
        finalAmountToPay: string;
        "faireDetail": {
            "currency": string;
            "estimatedFare": string;
        },
        "transaction_id": string;
        "tripDetail": {
            "endlocation": {
                name: string;
                gps: string;
            },
            "startlocation": {
                name: string;
                gps: string;
            }
        }, 
        "updated_at": string;
        "vehicleDetail": {
            "category": string;
            "make": string;
            "model": string;
            "registration": string;
            "variant": string;
        };
    };
}