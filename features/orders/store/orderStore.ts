import { create } from "zustand";
import type { Order } from "../types/order";
import { persist } from "zustand/middleware";

type OrderStore = {
    orders: Order[];
    addOrder: (order: Order) => void;
};

export const useOrderStore = create<OrderStore>()(
    persist(
        (set) => ({
            orders: [],

            addOrder: (order) => {
                set((state) => ({
                    orders: [...state.orders, order],
                }));
            },
        }),
        {
            name: "techstore-orders",
        },
    ),
);
