import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Cart, CartItem } from "../types/cart";

export type CartStore = Cart & {
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
};

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [] as CartItem[],

            addItem: (item) => {
                set((state) => {
                    const existingItem = state.items.find(
                        (cartItem) => cartItem.product.id === item.product.id,
                    );

                    if (existingItem) {
                        return {
                            items: state.items.map((cartItem) =>
                                cartItem.product.id === item.product.id
                                    ? {
                                          ...cartItem,
                                          quantity:
                                              cartItem.quantity + item.quantity,
                                      }
                                    : cartItem,
                            ),
                        };
                    }

                    return { items: [...state.items, item] };
                });
            },

            removeItem: (id) => {
                set((state) => {
                    const updatedItems = state.items.filter(
                        (item) => item.product.id !== id,
                    );
                    return { items: updatedItems };
                });
            },

            updateQuantity: (id, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(id);
                    return;
                }
                set((state) => ({
                    items: state.items.map((item) =>
                        item.product.id === id ? { ...item, quantity } : item,
                    ),
                }));
            },

            clearCart: () => {
                set({ items: [] });
            },
        }),
        {
            name: "techstore-cart",
        },
    ),
);
