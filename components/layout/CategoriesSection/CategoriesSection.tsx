import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CategoryCard from "@/features/categories/components/CategoryCard";
import { categories } from "@/features/categories/data/categories";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const CategoriesSection = () => {
    return (
        <Section className="my-7">
            <Container>
                <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            Find your next upgrade
                        </p>
                        <h2 className="text-[23px] font-bold text-text-primary">
                            Explore categories
                        </h2>
                        <p className="mt-1 text-sm text-text-secondary">
                            Find the right technology for your lifestyle.
                        </p>
                    </div>
                    <Link
                        href="/categories"
                        className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-[#2860FF] md:mt-0"
                    >
                        Browse all categories
                        <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
                    {categories.map((category) => (
                        <li key={category.id}>
                            <CategoryCard category={category} />
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
};

export default CategoriesSection;
