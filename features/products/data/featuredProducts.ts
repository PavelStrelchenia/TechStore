import { products } from "./products";

const featuredProductIds = [
    "apple-macbook-air-m4",
    "dell-xps-16",
    "asus-zenbook-14-oled",
    "lenovo-thinkpad-x1-carbon",
    "hp-spectre-x360-14",
];

export const featuredProducts = products.filter((product) =>
    featuredProductIds.includes(product.id),
);
