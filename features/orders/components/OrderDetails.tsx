"use client";

import { products } from "@/features/products/data/products";
import { useOrderStore } from "../store/orderStore";
import Image from "next/image";

type OrderDetailsProps = {
    orderId: string;
};

const OrderDetails = ({ orderId }: OrderDetailsProps) => {
    const orders = useOrderStore((state) => state.orders);
    const hasHydrated = useOrderStore((state) => state.hasHydrated);

    if (!hasHydrated) {
        return <div>Loading order...</div>;
    }

    const order = orders.find((item) => item.id === orderId);

    if (!order) {
        return <div>Order not found!</div>;
    }

    return (
        <div className="mt-8 space-y-6">
            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-6">
                <h2 className="text-lg font-semibold text-[#080808]">
                    Order Information
                </h2>

                <div className="mt-5 space-y-3">
                    <div className="flex justify-between gap-4 text-sm">
                        <span className="text-[#77777a]">Order number</span>
                        <span className="font-mono font-semibold tracking-wider text-[#080808]">
                            {order.id}
                        </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                        <span className="text-[#77777a]">Order date</span>
                        <span className="font-medium text-[#080808]">
                            {new Date(order.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                },
                            )}
                        </span>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-6">
                <h2 className="text-lg font-semibold text-[#080808]">
                    Order Items
                </h2>

                <div className="mt-5 divide-y divide-[#e6e6e8]">
                    {order.items.map((item) => {
                        const product = products.find(
                            (product) => item.productId === product.id,
                        );

                        if (!product) return null;

                        return (
                            <div
                                key={item.productId}
                                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-[#f1f1f5]">
                                        <Image
                                            src={product.imageSrc}
                                            alt={product.title}
                                            fill
                                            sizes="80px"
                                            className="object-contain p-2"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="font-medium text-[#080808]">
                                            {product.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-[#77777a]">
                                            {product.brand}
                                        </p>

                                        <p className="mt-2 text-sm text-[#77777a]">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>
                                </div>

                                <p className="font-semibold text-[#080808]">
                                    $
                                    {(product.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-6">
                <h2 className="text-lg font-semibold text-[#080808]">
                    Order Summary
                </h2>

                <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm text-[#77777a]">Total</span>

                    <span className="text-xl font-semibold text-[#080808]">
                        ${order.totalPrice.toFixed(2)}
                    </span>
                </div>
            </section>
        </div>
    );
};

export default OrderDetails;
