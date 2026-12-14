import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Category } from "../data/categories";

type CategoryCardProps = {
    category: Category;
};

const CategoryCard = ({ category }: CategoryCardProps) => {
    return (
        <Link
            href={`/categories/${category.slug}`}
            className="group block h-full"
        >
            <article className="flex h-full w-full flex-col rounded-xl border border-[#EAEAEA] bg-white p-3 transition-shadow duration-200 hover:shadow-md sm:p-4">
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm">
                    <Image
                        src={category.imageSrc}
                        alt={category.title}
                        width={400}
                        height={300}
                        sizes="(max-width: 640px) 45vw, (max-width: 1280px) 28vw, 16vw"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#171717] transition-colors group-hover:text-[#2860FF] sm:text-base">
                        {category.title}
                    </h3>

                    <ArrowRight
                        aria-hidden="true"
                        size={17}
                        className="shrink-0 text-[#171717] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#2860FF]"
                    />
                </div>
            </article>
        </Link>
    );
};

export default CategoryCard;
