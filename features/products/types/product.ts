export type ProductCategory = "computers" | "audio" | "accessories" | "gaming";

export type ProductSpecification = {
    name: string;
    value: string;
};

export type Product = {
    id: string;
    title: string;
    description: string;

    brand: string;
    category: ProductCategory;

    imageSrc: string;
    images: string[];

    price: number;
    oldPrice: number | null;

    rating: number;
    reviewCount: number;

    newStatus: boolean;
    like: boolean;
    inStock: boolean;

    specifications: ProductSpecification[];
};
