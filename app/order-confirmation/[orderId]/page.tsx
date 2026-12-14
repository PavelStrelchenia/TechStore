import { CheckCircle2 } from "lucide-react";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import OrderDetails from "@/features/orders/components/OrderDetails";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer";

type PageProps = {
    params: Promise<{
        orderId: string;
    }>;
};

const ConfirmationContent = async ({ params }: PageProps) => {
    const { orderId } = await params;

    await connection();

    return (
        <main className="min-h-[60vh] bg-[#fafafa] px-6 py-12 md:py-16">
            <div className="mx-auto max-w-[800px]">
                <div className="flex flex-col items-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                        <CheckCircle2
                            size={44}
                            className="text-green-600"
                            strokeWidth={1.8}
                        />
                    </div>

                    <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                        Order Confirmed!
                    </h1>

                    <p className="mt-3 max-w-[500px] text-sm leading-6 text-[#77777a] md:text-base">
                        Thank you for your purchase. Your order has been
                        successfully placed.
                    </p>

                    <p className="mt-4 text-sm text-[#77777a]">
                        Order number:{" "}
                        <span className="font-mono font-semibold tracking-wider text-[#080808]">
                            {orderId}
                        </span>
                    </p>

                    <Link
                        href="/shop"
                        className="mt-7 inline-flex items-center justify-center rounded-md bg-[#2860FF] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
                    >
                        Continue Shopping
                    </Link>
                </div>

                <OrderDetails orderId={orderId} />
            </div>
        </main>
    );
};

const ConfirmationPage = ({ params }: PageProps) => {
    return (
        <>
            <Header />
            <Suspense
                fallback={
                    <main className="min-h-[60vh] px-6 py-20 text-center text-sm text-[#777]">
                        Loading order...
                    </main>
                }
            >
                <ConfirmationContent params={params} />
            </Suspense>
            <Footer />
        </>
    );
};

export default ConfirmationPage;
