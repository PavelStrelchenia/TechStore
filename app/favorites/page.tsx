"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

import Container from "@/components/ui/Container";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header/Header";
import ProductGrid from "@/features/products/components/ProductGrid";
import { products } from "@/features/products/data/products";
import { useFavoritesStore } from "@/features/favorites/store/favoritesStore";

export default function FavoritesPage() {
    const productIds = useFavoritesStore((state) => state.productIds);
    const hasHydrated = useFavoritesStore((state) => state.hasHydrated);
    const favoriteProducts = useMemo(
        () => products.filter((product) => productIds.includes(product.id)),
        [productIds],
    );

    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="mb-9">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            Your collection
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                            Favorites
                        </h1>
                        <p className="mt-3 text-sm text-[#4e4e50]">
                            Products you have saved for later.
                        </p>
                    </div>

                    {!hasHydrated ? (
                        <div className="h-56 animate-pulse rounded-xl bg-[#f1f1f5]" />
                    ) : favoriteProducts.length > 0 ? (
                        <ProductGrid products={favoriteProducts} />
                    ) : (
                        <div className="flex flex-col items-center rounded-xl border border-[#e6e6e8] bg-white px-6 py-16 text-center md:py-20">
                            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f1f1f5]">
                                <Heart
                                    size={34}
                                    strokeWidth={1.5}
                                    className="text-[#4e4e50]"
                                    aria-hidden="true"
                                />
                            </div>
                            <h2 className="text-xl font-semibold text-[#080808]">
                                No favorites yet
                            </h2>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-[#4e4e50]">
                                Save products you like and they will appear here.
                            </p>
                            <Link
                                href="/shop"
                                className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-[#2860FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1749db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2860FF]"
                            >
                                Continue shopping
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    )}
                </Container>
            </main>
            <Footer />
        </>
    );
}
