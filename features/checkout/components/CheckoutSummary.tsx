"use client";

import { useCartStore } from "@/features/cart/store/cartStore";
import Image from "next/image";

type CheckoutSummaryProps = {
    deliveryMethod: "standard" | "express";
};

const CheckoutSummary = ({ deliveryMethod }: CheckoutSummaryProps) => {
    const items = useCartStore((state) => state.items);

    const subtotal = items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
    );

    const shipping = deliveryMethod === "express" ? 19.99 : 0;
    const total = subtotal + shipping;

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(price);

    return (
        <aside className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-7 lg:sticky lg:top-28">
            <h2 className="mb-6 text-lg font-semibold text-[#080808]">
                Order Summary
            </h2>

            <div className="max-h-[360px] space-y-5 overflow-y-auto">
                {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-[#f5f5f5]">
                            <Image
                                src={item.product.imageSrc}
                                alt={item.product.title}
                                fill
                                sizes="80px"
                                className="object-contain p-2"
                            />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="line-clamp-2 text-sm font-medium text-[#080808]">
                                {item.product.title}
                            </h3>

                            <p className="mt-1 text-xs text-[#777]">
                                Qty: {item.quantity}
                            </p>

                            <p className="mt-2 text-sm font-semibold text-[#080808]">
                                {formatPrice(
                                    item.product.price * item.quantity,
                                )}
                            </p>
                        </div>
                    </div>
                ))}

                {items.length === 0 && (
                    <p className="py-4 text-sm text-[#777]">
                        Your cart is empty.
                    </p>
                )}
            </div>

            <div className="my-6 border-t border-[#e6e6e8]" />

            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-[#777]">Subtotal</span>
                    <span className="font-medium text-[#080808]">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-[#777]">Shipping</span>
                    <span className="font-medium text-[#080808]">
                        {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                </div>
            </div>

            <div className="my-6 border-t border-[#e6e6e8]" />

            <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-[#080808]">
                    Total
                </span>

                <span className="text-xl font-semibold text-[#080808]">
                    {formatPrice(total)}
                </span>
            </div>
        </aside>
    );
};

export default CheckoutSummary;
