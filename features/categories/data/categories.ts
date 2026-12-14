export type Category = {
    id: string;
    slug: string;
    title: string;
    imageSrc: string;
    description: string;
};

export const categories: Category[] = [
    {
        id: "audio",
        slug: "audio",
        title: "Audio",
        imageSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
        description: "Headphones, speakers and sound equipment for every moment.",
    },
    {
        id: "computers",
        slug: "computers",
        title: "Computers",
        imageSrc: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
        description: "Powerful laptops and computers for work, study and creativity.",
    },
    {
        id: "peripherals",
        slug: "peripherals",
        title: "Peripherals",
        imageSrc: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
        description: "Keyboards, mice and essential tools for your setup.",
    },
    {
        id: "monitors",
        slug: "monitors",
        title: "Monitors",
        imageSrc: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
        description: "Find the right display for productivity, design and gaming.",
    },
    {
        id: "accessories",
        slug: "accessories",
        title: "Accessories",
        imageSrc: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
        description: "Smart everyday essentials that make technology work better.",
    },
    {
        id: "devices",
        slug: "devices",
        title: "Devices",
        imageSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
        description: "Discover connected devices and entertainment technology.",
    },
];
