import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer";
import ProductDetails from "@/features/products/components/ProductDetails";
import { products } from "@/features/products/data/products";

type ProductPageProps = {
    params: Promise<{ id: string }>;
};

export function generateStaticParams() {
    return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { id } = await params;
    const product = products.find((item) => item.id === id);

    if (!product) {
        return { title: "Product not found | TechStore" };
    }

    return {
        title: `${product.title} | TechStore`,
        description: product.description,
    };
}

const ProductContent = async ({ params }: ProductPageProps) => {
    const { id } = await params;

    await connection();

    const product = products.find((item) => item.id === id);

    if (!product) {
        notFound();
    }

    return <ProductDetails product={product} />;
};

export default function ProductPage({ params }: ProductPageProps) {
    return (
        <>
            <Header />
            <Suspense
                fallback={
                    <main className="min-h-[60vh] px-6 py-20 text-center text-sm text-[#777]">
                        Loading product...
                    </main>
                }
            >
                <ProductContent params={params} />
            </Suspense>
            <Footer />
        </>
    );
}
