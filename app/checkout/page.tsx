"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header/Header";
import Container from "@/components/ui/Container";

import CheckoutForm from "@/features/checkout/components/CheckoutForm";
import CheckoutSummary from "@/features/checkout/components/CheckoutSummary";
import { useState } from "react";

const CheckoutPage = () => {
    const [deliveryMethod, setDeliveryMethod] = useState<
        "standard" | "express"
    >("standard");

    return (
        <>
            <Header />
            <main className="min-h-[60vh] bg-[#fafafa] py-10 md:py-16">
                <Container>
                    <h1 className="mb-8 text-2xl font-semibold text-[#080808] md:text-3xl">
                        Checkout
                    </h1>

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
                        <CheckoutForm
                            deliveryMethod={deliveryMethod}
                            onDeliveryMethodChange={setDeliveryMethod}
                        />
                        <CheckoutSummary deliveryMethod={deliveryMethod} />
                    </div>
                </Container>
            </main>
            <Footer />
        </>
    );
};

export default CheckoutPage;
