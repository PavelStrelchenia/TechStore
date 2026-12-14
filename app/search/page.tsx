import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header/Header";
import ProductGrid from "@/features/products/components/ProductGrid";
import { products } from "@/features/products/data/products";

export const metadata: Metadata = {
    title: "Search products | TechStore",
    description: "Search the TechStore product collection.",
};

export const instant = false;

type SearchPageProps = {
    searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q = "" } = await searchParams;
    const query = q.trim().toLowerCase();
    const results = query
        ? products.filter((product) =>
              [product.title, product.brand, product.category, product.description]
                  .join(" ")
                  .toLowerCase()
                  .includes(query),
          )
        : [];

    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="mb-9">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            Find what you need
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                            Search
                        </h1>
                        <form action="/search" className="mt-6 flex max-w-2xl gap-2">
                            <input
                                type="search"
                                name="q"
                                defaultValue={q}
                                placeholder="Search products, brands..."
                                aria-label="Search products"
                                className="min-w-0 flex-1 rounded-lg border border-[#e6e6e8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#2860FF]"
                            />
                            <button
                                type="submit"
                                className="rounded-lg bg-[#2860FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1749db]"
                            >
                                Search
                            </button>
                        </form>
                        {query && (
                            <p className="mt-4 text-sm text-[#4e4e50]">
                                {results.length} results for “{q}”
                            </p>
                        )}
                    </div>
                    {query ? (
                        <ProductGrid products={results} />
                    ) : (
                        <p className="rounded-xl border border-dashed border-[#d8d8dc] bg-white px-6 py-14 text-center text-sm text-[#4e4e50]">
                            Enter a product name or brand to start searching.
                        </p>
                    )}
                </Container>
            </main>
            <Footer />
        </>
    );
}
