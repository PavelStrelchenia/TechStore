export type Order = {
    id: string;
    createdAt: string;

    customer: {
        email: string;
        phone: string;
        firstName: string;
        lastName: string;
    };

    shippingAddress: {
        address: string;
        city: string;
        apartment?: string;
        state: string;
        postalCode: string;
        country: string;
    };

    deliveryMethod: "standard" | "express";
    paymentMethod: "card" | "cash";

    items: {
        productId: string;
        quantity: number;
    }[];

    totalPrice: number;
};
