import type { Metadata } from "next";
import { notFound } from "next/navigation";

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

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = products.find((item) => item.id === id);

    if (!product) {
        notFound();
    }

    return (
        <>
            <Header />
            <ProductDetails product={product} />
            <Footer />
        </>
    );
}
