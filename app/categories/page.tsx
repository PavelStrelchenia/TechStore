import Container from "@/components/ui/Container";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header/Header";
import CategoryCard from "@/features/categories/components/CategoryCard";
import { categories } from "@/features/categories/data/categories";

const CategoriesPage = () => {
    return (
        <>
            <Header />
            <main className="min-h-[60vh] py-10 md:py-16">
                <Container>
                    <div className="mb-10 md:mb-14">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2860FF]">
                            Browse TechStore
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                            All Categories
                        </h1>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#4e4e50] md:text-base">
                            Explore our collection by category and find the technology
                            that fits your everyday life.
                        </p>
                    </div>

                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6">
                        {categories.map((category) => (
                            <li key={category.id}>
                                <CategoryCard category={category} />
                            </li>
                        ))}
                    </ul>
                </Container>
            </main>
            <Footer />
        </>
    );
};

export default CategoriesPage;
