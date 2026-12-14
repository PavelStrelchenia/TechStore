"use client";

import { Heart, Minus, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Product } from "../types/product";
import { useCartStore } from "@/features/cart/store/cartStore";
import { useFavoritesStore } from "@/features/favorites/store/favoritesStore";

type ProductCardProps = Product;

const ProductCard = (product: ProductCardProps) => {
    const cartItems = useCartStore((state) => state.items);
    const addItem = useCartStore((state) => state.addItem);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const productIds = useFavoritesStore((state) => state.productIds);
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

    const cartItem = cartItems.find((item) => item.product.id === product.id);
    const quantityInCart = cartItem?.quantity ?? 0;
    const isFavorite = productIds.includes(product.id);
    const productHref = `/products/${product.id}`;

    return (
        <article className="relative flex h-full w-full min-w-0 flex-col rounded-xl border border-[#EAEAEA] bg-white p-3 transition-shadow duration-200 hover:shadow-md sm:p-4">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center sm:aspect-[5/4]">
                {product.newStatus && (
                    <span className="absolute left-0 top-0 z-10 rounded-md bg-[#F0F0F2] px-2 py-1 text-[11px] font-semibold text-[#171717]">
                        New
                    </span>
                )}

                <Link
                    href={productHref}
                    aria-label={`View ${product.title} details`}
                    className="flex h-full w-full items-center justify-center"
                >
                    <Image
                        src={product.imageSrc}
                        alt={product.title}
                        width={400}
                        height={300}
                        className="h-full max-h-[150px] w-full max-w-[220px] object-contain sm:max-h-[165px]"
                    />
                </Link>

                <button
                    type="button"
                    aria-label={isFavorite ? `Remove ${product.title} from favorites` : `Add ${product.title} to favorites`}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute right-0 top-0 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#333] shadow-sm transition-colors hover:bg-[#F0F0F2] hover:text-[#2860FF]"
                >
                    <Heart
                        size={19}
                        strokeWidth={1.7}
                        fill={isFavorite ? "#2860FF" : "none"}
                        stroke={isFavorite ? "#2860FF" : "currentColor"}
                    />
                </button>
            </div>

            <div className="mt-3 flex flex-1 flex-col">
                <Link
                    href={productHref}
                    className="min-h-10 text-[15px] font-semibold leading-5 text-[#171717] line-clamp-2 transition-colors hover:text-[#2860FF] sm:text-base"
                >
                    {product.title}
                </Link>

                <div className="mt-3 flex items-center gap-1.5 text-sm text-text-secondary">
                    <Star size={15} fill="#F5B544" stroke="#F5B544" aria-hidden="true" />
                    <span className="font-medium text-[#171717]">{product.rating}</span>
                    <span>({product.reviewCount})</span>
                </div>

                <div className="mb-4 mt-4 text-lg font-bold text-[#171717]">
                    {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                    }).format(product.price)}
                </div>

                <Link
                    href={productHref}
                    className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-[#171717] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2860FF]"
                >
                    View details
                </Link>

                {quantityInCart > 0 ? (
                    <div className="mt-2 flex min-h-11 w-full items-center justify-between rounded-lg border border-[#2860FF] bg-[#F5F7FF] px-2">
                        <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantityInCart - 1)}
                            aria-label={`Remove one ${product.title} from cart`}
                            className="flex size-8 items-center justify-center rounded-md text-[#2860FF] transition-colors hover:bg-white"
                        >
                            <Minus size={17} />
                        </button>
                        <span
                            className="text-sm font-semibold tabular-nums text-[#171717]"
                            aria-live="polite"
                            aria-label={`${quantityInCart} in cart`}
                        >
                            {quantityInCart} in cart
                        </span>
                        <button
                            type="button"
                            onClick={() => updateQuantity(product.id, Math.min(99, quantityInCart + 1))}
                            disabled={quantityInCart >= 99}
                            aria-label={`Add one more ${product.title} to cart`}
                            className="flex size-8 items-center justify-center rounded-md text-[#2860FF] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Plus size={17} />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => addItem({ product, quantity: 1 })}
                        type="button"
                        disabled={!product.inStock}
                        className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-[#E6E6E8] bg-white px-4 py-3 text-sm font-semibold text-[#171717] transition-colors duration-200 hover:border-[#2860FF] hover:bg-[#F5F7FF] hover:text-[#2860FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2860FF] disabled:cursor-not-allowed disabled:border-[#E6E6E8] disabled:bg-[#F1F1F5] disabled:text-[#999999]"
                    >
                        {product.inStock ? "Add to cart" : "Out of stock"}
                    </button>
                )}
            </div>
        </article>
    );
};

export default ProductCard;
