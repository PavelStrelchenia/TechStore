import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesStore = {
    productIds: string[];
    hasHydrated: boolean;
    toggleFavorite: (productId: string) => void;
    setHasHydrated: (value: boolean) => void;
};

export const useFavoritesStore = create<FavoritesStore>()(
    persist(
        (set) => ({
            productIds: [],
            hasHydrated: false,
            toggleFavorite: (productId) =>
                set((state) => ({
                    productIds: state.productIds.includes(productId)
                        ? state.productIds.filter((id) => id !== productId)
                        : [...state.productIds, productId],
                })),
            setHasHydrated: (value) => set({ hasHydrated: value }),
        }),
        {
            name: "techstore-favorites",
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        },
    ),
);
