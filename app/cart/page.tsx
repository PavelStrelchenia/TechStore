"use client";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { useCartStore } from "@/features/cart/store/cartStore";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from "lucide-react";

const CartPage = () => {
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);

    const totalPrice = items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);

    const totalItems = items.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const formatPrice = (price: number) =>
        `$${price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    return (
        <>
            <Header />
            <main className="min-h-[60vh] bg-[#fafafa] py-10 md:py-16">
                <Container>
                    {/* Page heading */}
                    <div className="mb-10">
                        <p className="mb-2 text-sm font-medium text-[#2860FF]">
                            Shopping bag
                        </p>
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <h1 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                                Your Cart
                            </h1>

                            {items.length > 0 && (
                                <p className="text-sm text-[#4e4e50]">
                                    {totalItems}{" "}
                                    {totalItems === 1 ? "item" : "items"}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Empty cart */}
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center rounded-lg border border-[#e6e6e8] bg-white px-5 py-16 text-center md:py-24">
                            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f1f1f5]">
                                <ShoppingBag
                                    size={34}
                                    strokeWidth={1.5}
                                    className="text-[#4e4e50]"
                                />
                            </div>

                            <h2 className="mb-2 text-xl font-semibold text-[#080808] md:text-2xl">
                                Your cart is empty
                            </h2>

                            <p className="mb-7 max-w-sm text-sm leading-6 text-[#4e4e50]">
                                Looks like you haven&apos;t added anything to
                                your cart yet. Explore our collection and find
                                something you love.
                            </p>

                            <Link
                                href="/shop"
                                className="inline-flex items-center gap-2 rounded-md bg-[#2860FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1749db]"
                            >
                                Continue shopping
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
                            {/* Cart items */}
                            <section className="overflow-hidden rounded-lg border border-[#e6e6e8] bg-white">
                                <div className="border-b border-[#e6e6e8] px-5 py-4 md:px-6">
                                    <h2 className="font-semibold text-[#080808]">
                                        Cart items ({items.length})
                                    </h2>
                                </div>

                                <div className="divide-y divide-[#e6e6e8]">
                                    {items.map((item) => (
                                        <div
                                            key={item.product.id}
                                            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center md:gap-6 md:p-6"
                                        >
                                            {/* Product image */}
                                            <Link
                                                href={`/products/${item.product.id}`}
                                                className="flex h-28 w-full shrink-0 items-center justify-center rounded-md bg-[#f7f7f9] sm:h-28 sm:w-36"
                                            >
                                                <Image
                                                    src={item.product.images[0]}
                                                    alt={item.product.title}
                                                    width={160}
                                                    height={100}
                                                    className="h-full w-full object-contain p-2"
                                                />
                                            </Link>

                                            {/* Product information */}
                                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:min-h-28">
                                                <div>
                                                    <Link
                                                        href={`/products/${item.product.id}`}
                                                        className="font-semibold text-[#080808] transition-colors hover:text-[#2860FF]"
                                                    >
                                                        {item.product.title}
                                                    </Link>

                                                    <p className="mt-1 text-sm text-[#4e4e50]">
                                                        {item.product.brand}
                                                    </p>
                                                </div>

                                                <div className="flex flex-wrap items-center justify-between gap-3">
                                                    {/* Quantity controls */}
                                                    <div className="flex h-10 items-center overflow-hidden rounded-md border border-[#e6e6e8]">
                                                        <button
                                                            type="button"
                                                            aria-label={`Decrease quantity of ${item.product.title}`}
                                                            onClick={() =>
                                                                updateQuantity(
                                                                    item.product
                                                                        .id,
                                                                    item.quantity -
                                                                        1,
                                                                )
                                                            }
                                                            className="flex h-full w-10 items-center justify-center text-[#4e4e50] transition-colors hover:bg-[#f1f1f5] hover:text-[#080808]"
                                                        >
                                                            <Minus size={15} />
                                                        </button>

                                                        <span className="min-w-9 text-center text-sm font-medium text-[#080808]">
                                                            {item.quantity}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            aria-label={`Increase quantity of ${item.product.title}`}
                                                            onClick={() =>
                                                                updateQuantity(
                                                                    item.product
                                                                        .id,
                                                                    item.quantity +
                                                                        1,
                                                                )
                                                            }
                                                            className="flex h-full w-10 items-center justify-center text-[#4e4e50] transition-colors hover:bg-[#f1f1f5] hover:text-[#080808]"
                                                        >
                                                            <Plus size={15} />
                                                        </button>
                                                    </div>

                                                    {/* Remove button */}
                                                    <button
                                                        type="button"
                                                        aria-label={`Remove ${item.product.title} from cart`}
                                                        onClick={() =>
                                                            removeItem(
                                                                item.product.id,
                                                            )
                                                        }
                                                        className="inline-flex min-h-9 items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:border-red-300 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                                    >
                                                        <Trash2 size={16} />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Product price */}
                                            <div className="text-right sm:min-w-24">
                                                <p className="font-semibold text-[#080808]">
                                                    {formatPrice(
                                                        item.product.price *
                                                            item.quantity,
                                                    )}
                                                </p>
                                                <p className="mt-1 text-xs text-[#77777a]">
                                                    {formatPrice(
                                                        item.product.price,
                                                    )}{" "}
                                                    / item
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-[#e6e6e8] px-5 py-4 md:px-6">
                                    <Link
                                        href="/shop"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#4e4e50] transition-colors hover:text-[#2860FF]"
                                    >
                                        <ArrowLeft size={16} />
                                        Continue shopping
                                    </Link>
                                </div>
                            </section>

                            {/* Order summary */}
                            <aside className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-6 lg:sticky lg:top-28">
                                <h2 className="mb-6 text-xl font-semibold tracking-tight text-[#080808]">
                                    Order Summary
                                </h2>

                                <div className="space-y-4">
                                    <div className="flex justify-between gap-3 text-sm">
                                        <span className="text-[#4e4e50]">
                                            Subtotal ({totalItems} items)
                                        </span>
                                        <span className="font-medium text-[#080808]">
                                            {formatPrice(totalPrice)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-3 text-sm">
                                        <span className="text-[#4e4e50]">
                                            Shipping
                                        </span>
                                        <span className="font-medium text-green-600">
                                            Free
                                        </span>
                                    </div>

                                    <div className="border-t border-[#e6e6e8] pt-5">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="font-semibold text-[#080808]">
                                                Total
                                            </span>
                                            <span className="text-2xl font-bold tracking-tight text-[#080808]">
                                                {formatPrice(totalPrice)}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-[#77777a]">
                                            Including all applicable taxes
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href="/checkout"
                                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-[#2860FF] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
                                >
                                    Proceed to checkout
                                    <ArrowRight size={17} />
                                </Link>

                                <div className="mt-6 border-t border-[#e6e6e8] pt-5">
                                    <div className="flex items-center justify-center gap-2 text-xs text-[#77777a]">
                                        <ShoppingBag size={15} />
                                        Secure shopping at TechStore
                                    </div>
                                </div>
                            </aside>
                        </div>
                    )}
                </Container>
            </main>
            <Footer />
        </>
    );
};

export default CartPage;
