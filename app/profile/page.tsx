"use client";

import Link from "next/link";
import { useOrderStore } from "@/features/orders/store/orderStore";
import Container from "@/components/ui/Container";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer";

const formatDate = (value: string) =>
    new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(value));

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);

export default function ProfilePage() {
    const orders = useOrderStore((state) => state.orders);
    const hasHydrated = useOrderStore((state) => state.hasHydrated);

    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="mb-9">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            Your account
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                            Profile
                        </h1>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#4e4e50]">
                            Review the demo orders saved in this browser.
                        </p>
                    </div>

                    <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50/70 p-5">
                        <p className="text-sm font-semibold text-[#1749a8]">
                            Demo account
                        </p>
                        <p className="mt-1 text-sm leading-6 text-[#4e4e50]">
                            Customer sign-in is not enabled. Orders are stored locally in your browser and are visible only in this demo session.
                        </p>
                    </div>

                    <section>
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <h2 className="text-xl font-semibold text-[#080808]">Order history</h2>
                            <span className="text-sm text-[#777]">
                                {hasHydrated ? orders.length : "—"} orders
                            </span>
                        </div>

                        {!hasHydrated ? (
                            <div className="h-40 animate-pulse rounded-xl bg-[#f1f1f5]" />
                        ) : orders.length ? (
                            <div className="space-y-3">
                                {[...orders].reverse().map((order) => (
                                    <article key={order.id} className="flex flex-col gap-4 rounded-xl border border-[#e6e6e8] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <p className="font-semibold text-[#080808]">Order #{order.id}</p>
                                            <p className="mt-1 text-sm text-[#777]">{formatDate(order.createdAt)}</p>
                                            <p className="mt-2 text-sm text-[#4e4e50]">
                                                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items · {order.deliveryMethod === "express" ? "Express delivery" : "Standard delivery"}
                                            </p>
                                        </div>
                                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                                            <span className="font-semibold text-[#080808]">{formatPrice(order.totalPrice)}</span>
                                            <Link href={`/order-confirmation/${order.id}`} className="rounded-lg border border-[#e6e6e8] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2860FF] hover:text-[#2860FF]">
                                                View order
                                            </Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-dashed border-[#d8d8dc] bg-white px-6 py-14 text-center">
                                <h3 className="font-semibold text-[#080808]">No orders yet</h3>
                                <p className="mt-2 text-sm text-[#666]">Your completed demo orders will appear here.</p>
                                <Link href="/shop" className="mt-5 inline-flex rounded-lg bg-[#2860FF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1749db]">
                                    Start shopping
                                </Link>
                            </div>
                        )}
                    </section>
                </Container>
            </main>
            <Footer />
        </>
    );
}
