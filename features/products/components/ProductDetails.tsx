"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cartStore";
import Button from "@/components/ui/Button";
import type { Product } from "../types/product";
import { useFavoritesStore } from "@/features/favorites/store/favoritesStore";

type ProductDetailsProps = {
    product: Product;
};

const ProductDetails = ({ product }: ProductDetailsProps) => {
    const galleryImages =
        product.images.length > 0 ? product.images : [product.imageSrc];

    const [activeImage, setActiveImage] = useState(galleryImages[0]);
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    const addItem = useCartStore((state) => state.addItem);
    const isFavorite = useFavoritesStore((state) => state.productIds.includes(product.id));
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

    const handleAddToCart = () => {
        addItem({ product, quantity });
        setAddedToCart(true);
    };

    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(product.price);

    const formattedOldPrice =
        product.oldPrice === null
            ? null
            : new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
              }).format(product.oldPrice);

    return (
        <main className="pb-20 pt-8 md:pt-12">
            <div className="mx-auto w-full max-w-[1280px] px-6">
                <Link
                    href="/shop"
                    className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-[#2860FF]"
                >
                    <ArrowLeft size={16} />
                    Back to shop
                </Link>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                    <section aria-label="Product images" className="min-w-0">
                        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border-primary bg-white p-8">
                            {product.newStatus && (
                                <span className="absolute left-5 top-5 z-10 rounded-md bg-[#F0F0F2] px-3 py-1.5 text-xs font-semibold text-text-primary">
                                    New
                                </span>
                            )}

                            <Image
                                src={activeImage}
                                alt={product.title}
                                width={720}
                                height={720}
                                priority
                                className="h-full max-h-[520px] w-full object-contain"
                            />
                        </div>

                        {galleryImages.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3">
                                {galleryImages.map((image, index) => (
                                    <button
                                        key={image + index}
                                        type="button"
                                        onClick={() => setActiveImage(image)}
                                        aria-label={`View product image ${index + 1}`}
                                        aria-pressed={activeImage === image}
                                        className={`relative aspect-square overflow-hidden rounded-xl border bg-white p-3 transition-colors ${activeImage === image ? "border-[#2860FF]" : "border-border-primary hover:border-[#999]"}`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.title} view ${index + 1}`}
                                            fill
                                            sizes="120px"
                                            className="object-contain"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="flex min-w-0 flex-col">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            {product.brand}
                        </p>

                        <h1 className="mt-3 text-3xl font-bold leading-tight text-text-primary md:text-4xl">
                            {product.title}
                        </h1>

                        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                            <Star size={16} fill="#F5B544" stroke="#F5B544" />
                            <span className="font-semibold text-text-primary">
                                {product.rating.toFixed(1)}
                            </span>
                            <span className="text-text-secondary">
                                ({product.reviewCount} reviews)
                            </span>
                            <span className="mx-1 text-border-primary">|</span>
                            <span
                                className={
                                    product.inStock
                                        ? "font-medium text-emerald-700"
                                        : "font-medium text-red-600"
                                }
                            >
                                {product.inStock ? "In stock" : "Out of stock"}
                            </span>
                        </div>

                        <div className="mt-7 flex flex-wrap items-baseline gap-3">
                            <span className="text-3xl font-bold text-text-primary">
                                {formattedPrice}
                            </span>
                            {formattedOldPrice && (
                                <span className="text-lg text-text-secondary line-through">
                                    {formattedOldPrice}
                                </span>
                            )}
                        </div>

                        <p className="mt-6 text-sm leading-7 text-text-secondary md:text-base">
                            {product.description}
                        </p>

                        <div className="mt-8 border-y border-border-primary py-6">
                            <div className="flex flex-wrap items-center gap-4">
                                <div className="inline-flex h-12 items-center rounded-lg border border-border-primary">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((value) =>
                                                Math.max(1, value - 1),
                                            )
                                        }
                                        disabled={quantity <= 1}
                                        aria-label="Decrease quantity"
                                        className="flex h-full w-11 items-center justify-center text-text-primary transition-colors hover:text-[#2860FF] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-10 text-center text-sm font-semibold tabular-nums text-text-primary">
                                        {quantity}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((value) =>
                                                Math.min(99, value + 1),
                                            )
                                        }
                                        disabled={quantity >= 99}
                                        aria-label="Increase quantity"
                                        className="flex h-full w-11 items-center justify-center text-text-primary transition-colors hover:text-[#2860FF] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <Button
                                    type="button"
                                    onClick={handleAddToCart}
                                    disabled={!product.inStock}
                                    className="inline-flex min-h-12 flex-1 flex-row flex-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#171717] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#333] disabled:cursor-not-allowed disabled:bg-[#999]"
                                >
                                    {addedToCart ? (
                                        <Check size={17} />
                                    ) : (
                                        <ShoppingBag size={17} />
                                    )}
                                    {addedToCart
                                        ? "Added to cart"
                                        : product.inStock
                                          ? "Add to cart"
                                          : "Out of stock"}
                                </Button>

                                <button
                                    type="button"
                                    onClick={() => toggleFavorite(product.id)}
                                    aria-pressed={isFavorite}
                                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-semibold transition-colors ${isFavorite ? "border-[#2860FF] bg-[#F5F7FF] text-[#2860FF]" : "border-border-primary bg-white text-text-primary hover:border-[#2860FF] hover:text-[#2860FF]"}`}
                                >
                                    <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
                                    {isFavorite ? "Saved" : "Save"}
                                </button>
                            </div>

                            {addedToCart && (
                                <p
                                    role="status"
                                    className="mt-3 text-sm text-emerald-700"
                                >
                                    {quantity}{" "}
                                    {quantity === 1 ? "item" : "items"} added to
                                    your cart.
                                </p>
                            )}
                        </div>

                        <div className="mt-8">
                            <h2 className="text-lg font-semibold text-text-primary">
                                Product details
                            </h2>
                            <dl className="mt-4 divide-y divide-border-primary border-y border-border-primary">
                                <div className="flex justify-between gap-4 py-3 text-sm">
                                    <dt className="text-text-secondary">
                                        Brand
                                    </dt>
                                    <dd className="text-right font-medium text-text-primary">
                                        {product.brand}
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-4 py-3 text-sm">
                                    <dt className="text-text-secondary">
                                        Category
                                    </dt>
                                    <dd className="text-right font-medium capitalize text-text-primary">
                                        {product.category}
                                    </dd>
                                </div>
                                {product.specifications.map((specification) => (
                                    <div
                                        key={specification.name}
                                        className="flex justify-between gap-4 py-3 text-sm"
                                    >
                                        <dt className="text-text-secondary">
                                            {specification.name}
                                        </dt>
                                        <dd className="max-w-[60%] text-right font-medium text-text-primary">
                                            {specification.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default ProductDetails;
