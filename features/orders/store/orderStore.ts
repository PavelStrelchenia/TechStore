import { create } from "zustand";
import type { Order } from "../types/order";
import { persist } from "zustand/middleware";

type OrderStore = {
    orders: Order[];
    addOrder: (order: Order) => void;
    hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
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

            hasHydrated: false,

            setHasHydrated: (state) => {
                set({
                    hasHydrated: state,
                });
            },
        }),
        {
            name: "techstore-orders",
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        },
    ),
);
