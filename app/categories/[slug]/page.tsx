import { notFound } from "next/navigation";

import Container from "@/components/ui/Container";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header/Header";
import CategoryCard from "@/features/categories/components/CategoryCard";
import { categories } from "@/features/categories/data/categories";
import ProductGrid from "@/features/products/components/ProductGrid";
import { products } from "@/features/products/data/products";

type CategoryPageProps = {
    params: Promise<{ slug: string }>;
};

const getCategoryProducts = (slug: string) => {
    switch (slug) {
        case "audio":
            return products.filter((product) => product.category === "audio");
        case "computers":
            return products.filter((product) => product.category === "computers");
        case "devices":
            return products.filter((product) => product.category === "gaming");
        case "peripherals":
            return products.filter(
                (product) =>
                    product.category === "accessories" &&
                    /keyboard|mouse|webcam|stream deck|controller|headset/i.test(product.title),
            );
        case "monitors":
            return products.filter((product) =>
                /monitor/i.test(product.title + " " + product.description),
            );
        case "accessories":
            return products.filter(
                (product) =>
                    product.category === "accessories" &&
                    !/keyboard|mouse|webcam|stream deck|controller|headset/i.test(product.title) &&
                    !/monitor/i.test(product.title + " " + product.description),
            );
        default:
            return [];
    }
};

export function generateStaticParams() {
    return categories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
    const { slug } = await params;
    const category = categories.find((item) => item.slug === slug);

    if (!category) notFound();

    const categoryProducts = getCategoryProducts(slug);

    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="mb-10">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            TechStore categories
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                            {category.title}
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4e4e50] md:text-base">
                            {category.description}
                        </p>
                        <p className="mt-4 text-sm text-[#77777a]">
                            {categoryProducts.length} products
                        </p>
                    </div>

                    <ProductGrid products={categoryProducts} />

                    <section className="mt-16 border-t border-[#e6e6e8] pt-10">
                        <div className="mb-6">
                            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                                Keep exploring
                            </p>
                            <h2 className="text-xl font-semibold text-[#080808]">
                                Other categories
                            </h2>
                        </div>
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {categories
                                .filter((item) => item.slug !== slug)
                                .map((item) => (
                                    <li key={item.id}>
                                        <CategoryCard category={item} />
                                    </li>
                                ))}
                        </ul>
                    </section>
                </Container>
            </main>
            <Footer />
        </>
    );
}
