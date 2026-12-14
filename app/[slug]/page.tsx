import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/features/products/components/ProductGrid";
import { products } from "@/features/products/data/products";

const pages = {
    about: {
        title: "Technology for better everyday living",
        eyebrow: "About TechStore",
        description: "We believe the right technology should make everyday life simpler, more productive and more enjoyable.",
        paragraphs: [
            "TechStore is a curated electronics concept built around useful products, thoughtful design and a straightforward shopping experience.",
            "From personal devices and computers to audio equipment and everyday accessories, our collection is organised to help you find the right tool for the way you work, create and relax.",
        ],
        highlights: [
            { title: "Curated selection", text: "A focused range of technology across the essentials." },
            { title: "Clear product details", text: "Specifications and useful information to support confident choices." },
            { title: "Customer-first experience", text: "A simple path from discovery to checkout." },
        ],
    },
    "help-center": {
        title: "How can we help?",
        eyebrow: "Customer support",
        description: "Find answers about browsing, orders, delivery and the TechStore demo experience.",
        paragraphs: [
            "This portfolio store is a demonstration. Orders are saved locally in your browser and are not sent to a warehouse or fulfilment service.",
            "For help exploring the demo, use the product pages, cart and checkout flow. You can also review the delivery and returns information on this site.",
        ],
        highlights: [
            { title: "Orders", text: "Demo orders are available in the Profile page on the same browser." },
            { title: "Delivery", text: "Standard and express delivery options are simulated during checkout." },
            { title: "Payments", text: "Payment selection is demonstrational. No payment is processed." },
        ],
    },
    shipping: {
        title: "Shipping information",
        eyebrow: "Delivery",
        description: "Choose the delivery option that fits your order during the demo checkout.",
        paragraphs: [
            "Standard delivery is shown as free and estimated at 3–5 business days. Express delivery is shown with an additional demonstration fee.",
            "These delivery options illustrate the checkout experience only. No parcel is prepared, dispatched or tracked.",
        ],
        highlights: [
            { title: "Standard delivery", text: "Free · Estimated 3–5 business days." },
            { title: "Express delivery", text: "$19.99 · A faster simulated delivery option." },
            { title: "Order status", text: "Your confirmation page displays the details saved in this browser." },
        ],
    },
    return: {
        title: "Returns & refunds",
        eyebrow: "After your order",
        description: "A clear returns policy is an important part of a reliable shopping experience.",
        paragraphs: [
            "TechStore is a portfolio demonstration and does not sell or ship physical products. No real return or refund can be requested through this website.",
            "The page is included to demonstrate how customer support information can be presented consistently throughout an e-commerce storefront.",
        ],
        highlights: [
            { title: "Demo purchases", text: "Checkout submissions create local demo order records only." },
            { title: "No payment captured", text: "The site does not connect to a payment provider." },
            { title: "Need to restart?", text: "You can clear the cart and create another test order at any time." },
        ],
    },
    "contact-us": {
        title: "Get in touch",
        eyebrow: "Contact",
        description: "Have feedback about the TechStore experience? We would like to hear it.",
        paragraphs: [
            "This is a demonstration storefront created as a frontend portfolio project. It does not operate a staffed customer service desk.",
            "For project-related feedback, use the contact details provided alongside the developer's portfolio or GitHub repository.",
        ],
        highlights: [
            { title: "Product questions", text: "Explore the product descriptions and specifications on each product page." },
            { title: "Technical feedback", text: "Report issues through the project's GitHub repository." },
            { title: "Demo orders", text: "Order information is stored locally in your browser." },
        ],
    },
    careers: {
        title: "Build better experiences",
        eyebrow: "Careers",
        description: "Great digital shopping experiences are built by people who care about the details.",
        paragraphs: [
            "TechStore is a concept project rather than an operating retailer, so there are no open positions at this time.",
            "This page is part of the storefront experience and demonstrates a complete company navigation structure.",
        ],
        highlights: [
            { title: "Design", text: "Accessible, consistent and responsive interfaces." },
            { title: "Engineering", text: "Reliable components and maintainable application architecture." },
            { title: "Customer experience", text: "Simple flows that help people make informed decisions." },
        ],
    },
    blog: {
        title: "The TechStore journal",
        eyebrow: "Ideas & inspiration",
        description: "A place for practical guides, product explainers and ideas for getting more from technology.",
        paragraphs: [
            "The journal section is part of the concept storefront. Editorial articles are not published in this demo yet.",
            "Explore the collection to discover the product categories and the kinds of buying guides that could live here.",
        ],
        highlights: [
            { title: "Buying guides", text: "How to choose devices for work, study and entertainment." },
            { title: "Setup inspiration", text: "Ideas for building a more useful desk and home setup." },
            { title: "Product explainers", text: "Understand the features that matter before you buy." },
        ],
    },
    press: {
        title: "TechStore press room",
        eyebrow: "Company information",
        description: "Brand information and resources for media and partners.",
        paragraphs: [
            "TechStore is a fictional e-commerce concept created for a frontend development portfolio.",
            "There are no official press releases, media assets or commercial partnerships associated with this demo.",
        ],
        highlights: [
            { title: "Brand", text: "TechStore — premium technology, presented with clarity." },
            { title: "Project", text: "A responsive storefront built with Next.js, React, TypeScript and Tailwind CSS." },
            { title: "Experience", text: "Product discovery, cart, checkout and local order confirmation." },
        ],
    },
};

type PageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return Object.keys(pages).concat(["deals", "arrivals"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    if (slug === "deals") return { title: "Special offers | TechStore" };
    if (slug === "arrivals") return { title: "New arrivals | TechStore" };
    const page = pages[slug as keyof typeof pages];
    return page
        ? { title: `${page.eyebrow} | TechStore`, description: page.description }
        : { title: "Page not found | TechStore" };
}

export default async function InfoPage({ params }: PageProps) {
    const { slug } = await params;

    if (slug === "deals" || slug === "arrivals") {
        const collection = slug === "deals"
            ? products.filter((product) => product.oldPrice !== null)
            : products.filter((product) => product.newStatus);
        return (
            <>
                <Header />
                <main className="min-h-[60vh] py-10 md:py-16">
                    <Container>
                        <div className="mb-9">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                                {slug === "deals" ? "Limited-time highlights" : "Just landed"}
                            </p>
                            <h1 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                                {slug === "deals" ? "Special offers" : "New arrivals"}
                            </h1>
                            <p className="mt-3 max-w-xl text-sm leading-6 text-[#4e4e50]">
                                {slug === "deals"
                                    ? "Explore products with a reduced demo price."
                                    : "Discover the latest additions to the TechStore collection."}
                            </p>
                        </div>
                        <ProductGrid products={collection} />
                    </Container>
                </main>
                <Footer />
            </>
        );
    }

    const page = pages[slug as keyof typeof pages];
    if (!page) notFound();

    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="max-w-3xl">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            {page.eyebrow}
                        </p>
                        <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#080808] md:text-5xl">
                            {page.title}
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-7 text-[#4e4e50] md:text-lg">
                            {page.description}
                        </p>
                    </div>

                    <div className="mt-12 grid gap-10 border-t border-[#e6e6e8] pt-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
                        <div className="max-w-2xl space-y-5 text-sm leading-7 text-[#4e4e50] md:text-base">
                            {page.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            <Link
                                href="/shop"
                                className="mt-3 inline-flex items-center rounded-lg bg-[#2860FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1749db]"
                            >
                                Explore the collection
                            </Link>
                        </div>

                        <div className="space-y-3">
                            {page.highlights.map((item) => (
                                <article key={item.title} className="rounded-xl border border-[#e6e6e8] bg-white p-5">
                                    <h2 className="font-semibold text-[#080808]">{item.title}</h2>
                                    <p className="mt-2 text-sm leading-6 text-[#666]">{item.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </Container>
            </main>
            <Footer />
        </>
    );
}
