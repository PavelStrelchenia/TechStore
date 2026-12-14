import type { Product } from "../types/product";

const PRODUCT_IMAGES = {
    laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    earbuds: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    speaker: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
    mouse: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",
    monitor: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
    phone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    watch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    gaming: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85",
    camera: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    tech: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
};

type ProductInput = Omit<Product, "imageSrc" | "images" | "like">;

function getProductImage(product: ProductInput) {
    const title = product.title.toLowerCase();
    const description = product.description.toLowerCase();

    if (/monitor/.test(title + " " + description)) return PRODUCT_IMAGES.monitor;
    if (product.category === "computers") return PRODUCT_IMAGES.laptop;
    if (product.category === "audio") {
        if (/speaker/.test(title)) return PRODUCT_IMAGES.speaker;
        if (/buds|earbuds|airpods/.test(title)) return PRODUCT_IMAGES.earbuds;
        return PRODUCT_IMAGES.headphones;
    }
    if (product.category === "gaming") return PRODUCT_IMAGES.gaming;
    if (/keyboard/.test(title)) return PRODUCT_IMAGES.keyboard;
    if (/mouse/.test(title)) return PRODUCT_IMAGES.mouse;
    if (/phone|pixel|iphone|galaxy s/.test(title)) return PRODUCT_IMAGES.phone;
    if (/watch/.test(title)) return PRODUCT_IMAGES.watch;
    if (/camera|webcam/.test(title)) return PRODUCT_IMAGES.camera;
    return PRODUCT_IMAGES.tech;
}

function createProduct(product: ProductInput): Product {
    const image = getProductImage(product);

    return {
        ...product,
        imageSrc: image,
        images: [image],
        like: false,
    };
}

export const products: Product[] = [
    // COMPUTERS вЂ” 12 products

    createProduct({
        id: "apple-macbook-air-m4",
        title: "Apple MacBook Air 13 M4",
        description:
            "A lightweight laptop designed for everyday productivity, creative work and seamless multitasking.",
        brand: "Apple",
        category: "computers",
        price: 1099,
        oldPrice: 1199,
        rating: 4.9,
        reviewCount: 284,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Apple M4" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "13.6-inch Liquid Retina" },
        ],
    }),

    createProduct({
        id: "dell-xps-16",
        title: "Dell XPS 16",
        description:
            "A premium laptop combining powerful performance, a stunning display and a refined aluminum design.",
        brand: "Dell",
        category: "computers",
        price: 1899,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 176,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 7" },
            { name: "Memory", value: "32 GB" },
            { name: "Storage", value: "1 TB SSD" },
            { name: "Display", value: "16.3-inch OLED" },
        ],
    }),

    createProduct({
        id: "asus-zenbook-14-oled",
        title: "ASUS Zenbook 14 OLED",
        description:
            "A compact productivity laptop with an OLED display, efficient hardware and a portable design.",
        brand: "ASUS",
        category: "computers",
        price: 1199,
        oldPrice: 1299,
        rating: 4.7,
        reviewCount: 132,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 7" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "1 TB SSD" },
            { name: "Display", value: "14-inch OLED" },
        ],
    }),

    createProduct({
        id: "lenovo-thinkpad-x1-carbon",
        title: "Lenovo ThinkPad X1 Carbon",
        description:
            "A business-class ultrabook built for professionals who need reliability, mobility and comfortable typing.",
        brand: "Lenovo",
        category: "computers",
        price: 1649,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 98,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 5" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "14-inch IPS" },
        ],
    }),

    createProduct({
        id: "hp-spectre-x360-14",
        title: "HP Spectre x360 14",
        description:
            "A versatile convertible laptop with a touchscreen display for work, creativity and entertainment.",
        brand: "HP",
        category: "computers",
        price: 1499,
        oldPrice: 1599,
        rating: 4.6,
        reviewCount: 87,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 7" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "1 TB SSD" },
            { name: "Display", value: "14-inch OLED Touch" },
        ],
    }),

    createProduct({
        id: "samsung-galaxy-book5-pro",
        title: "Samsung Galaxy Book5 Pro",
        description:
            "A slim laptop with a vivid AMOLED screen and efficient performance for everyday professional tasks.",
        brand: "Samsung",
        category: "computers",
        price: 1399,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 114,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 7" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "14-inch AMOLED" },
        ],
    }),

    createProduct({
        id: "lg-ultragear-27gr83q",
        title: "LG UltraGear 27GR83Q",
        description:
            "A high-refresh gaming monitor offering smooth motion, sharp visuals and an immersive gaming experience.",
        brand: "LG",
        category: "computers",
        price: 449,
        oldPrice: 499,
        rating: 4.8,
        reviewCount: 203,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Resolution", value: "2560 Г— 1440" },
            { name: "Refresh Rate", value: "240 Hz" },
            { name: "Panel", value: "IPS" },
            { name: "Size", value: "27 inches" },
        ],
    }),

    createProduct({
        id: "samsung-odyssey-g7-32",
        title: "Samsung Odyssey G7 32",
        description:
            "A curved gaming monitor designed to deliver immersive visuals and responsive gameplay.",
        brand: "Samsung",
        category: "computers",
        price: 599,
        oldPrice: null,
        rating: 4.6,
        reviewCount: 156,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Resolution", value: "2560 Г— 1440" },
            { name: "Refresh Rate", value: "240 Hz" },
            { name: "Panel", value: "VA Curved" },
            { name: "Size", value: "32 inches" },
        ],
    }),

    createProduct({
        id: "apple-imac-24-m4",
        title: "Apple iMac 24 M4",
        description:
            "An all-in-one desktop computer with a colorful design, sharp display and powerful Apple silicon.",
        brand: "Apple",
        category: "computers",
        price: 1499,
        oldPrice: null,
        rating: 4.9,
        reviewCount: 91,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Apple M4" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "24-inch Retina 4.5K" },
        ],
    }),

    createProduct({
        id: "microsoft-surface-pro-11",
        title: "Microsoft Surface Pro 11",
        description:
            "A flexible 2-in-1 device that combines tablet portability with the productivity of a Windows laptop.",
        brand: "Microsoft",
        category: "computers",
        price: 999,
        oldPrice: 1099,
        rating: 4.5,
        reviewCount: 73,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Snapdragon X Plus" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "13-inch OLED Touch" },
        ],
    }),

    createProduct({
        id: "acer-swift-go-14",
        title: "Acer Swift Go 14",
        description:
            "A practical everyday laptop with a compact form factor and a bright high-resolution display.",
        brand: "Acer",
        category: "computers",
        price: 849,
        oldPrice: 929,
        rating: 4.4,
        reviewCount: 119,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Processor", value: "Intel Core Ultra 5" },
            { name: "Memory", value: "16 GB" },
            { name: "Storage", value: "512 GB SSD" },
            { name: "Display", value: "14-inch OLED" },
        ],
    }),

    createProduct({
        id: "asus-proart-pa279crv",
        title: "ASUS ProArt PA279CRV",
        description:
            "A professional monitor built for accurate colors and detailed creative workflows.",
        brand: "ASUS",
        category: "computers",
        price: 529,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 64,
        newStatus: false,
        inStock: false,
        specifications: [
            { name: "Resolution", value: "3840 Г— 2160" },
            { name: "Refresh Rate", value: "60 Hz" },
            { name: "Panel", value: "IPS" },
            { name: "Size", value: "27 inches" },
        ],
    }),

    // AUDIO вЂ” 12 products

    createProduct({
        id: "sony-wh-1000xm5",
        title: "Sony WH-1000XM5",
        description:
            "Premium wireless headphones with advanced noise cancellation and detailed, balanced sound.",
        brand: "Sony",
        category: "audio",
        price: 329,
        oldPrice: 399,
        rating: 4.9,
        reviewCount: 542,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.2" },
            { name: "Battery Life", value: "Up to 30 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    createProduct({
        id: "bose-quietcomfort-ultra",
        title: "Bose QuietComfort Ultra",
        description:
            "Comfortable wireless headphones with immersive audio and powerful active noise cancellation.",
        brand: "Bose",
        category: "audio",
        price: 429,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 317,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.3" },
            { name: "Battery Life", value: "Up to 24 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    createProduct({
        id: "apple-airpods-pro-2",
        title: "Apple AirPods Pro 2",
        description:
            "Compact wireless earbuds with adaptive audio, excellent noise cancellation and seamless Apple integration.",
        brand: "Apple",
        category: "audio",
        price: 249,
        oldPrice: 279,
        rating: 4.9,
        reviewCount: 681,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "In-ear" },
            { name: "Connectivity", value: "Bluetooth" },
            { name: "Battery Life", value: "Up to 6 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    createProduct({
        id: "sennheiser-momentum-4",
        title: "Sennheiser Momentum 4",
        description:
            "Wireless headphones focused on high-quality sound, long battery life and all-day comfort.",
        brand: "Sennheiser",
        category: "audio",
        price: 349,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 228,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.2" },
            { name: "Battery Life", value: "Up to 60 hours" },
            { name: "Noise Cancellation", value: "Adaptive ANC" },
        ],
    }),

    createProduct({
        id: "jbl-live-770nc",
        title: "JBL Live 770NC",
        description:
            "Versatile wireless headphones with powerful bass, adaptive noise cancellation and comfortable ear cushions.",
        brand: "JBL",
        category: "audio",
        price: 159,
        oldPrice: 199,
        rating: 4.5,
        reviewCount: 194,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.3" },
            { name: "Battery Life", value: "Up to 65 hours" },
            { name: "Noise Cancellation", value: "Adaptive ANC" },
        ],
    }),

    createProduct({
        id: "nothing-ear-2",
        title: "Nothing Ear",
        description:
            "Minimalist wireless earbuds with transparent design, customizable sound and clear voice calls.",
        brand: "Nothing",
        category: "audio",
        price: 149,
        oldPrice: null,
        rating: 4.6,
        reviewCount: 143,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "In-ear" },
            { name: "Connectivity", value: "Bluetooth 5.3" },
            { name: "Battery Life", value: "Up to 6 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    createProduct({
        id: "marshall-major-v",
        title: "Marshall Major V",
        description:
            "Iconic on-ear headphones with a distinctive design, punchy sound and exceptionally long battery life.",
        brand: "Marshall",
        category: "audio",
        price: 129,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 208,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Type", value: "On-ear" },
            { name: "Connectivity", value: "Bluetooth 5.3" },
            { name: "Battery Life", value: "Over 100 hours" },
            { name: "Noise Cancellation", value: "Passive" },
        ],
    }),

    createProduct({
        id: "sonos-era-100",
        title: "Sonos Era 100",
        description:
            "A compact smart speaker delivering rich stereo sound for music, podcasts and everyday listening.",
        brand: "Sonos",
        category: "audio",
        price: 249,
        oldPrice: 279,
        rating: 4.8,
        reviewCount: 172,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Smart Speaker" },
            { name: "Connectivity", value: "Wi-Fi, Bluetooth" },
            { name: "Audio", value: "Stereo" },
            { name: "Voice Control", value: "Supported" },
        ],
    }),

    createProduct({
        id: "jbl-charge-5",
        title: "JBL Charge 5",
        description:
            "A portable waterproof Bluetooth speaker with powerful sound and a built-in power bank.",
        brand: "JBL",
        category: "audio",
        price: 149,
        oldPrice: 179,
        rating: 4.8,
        reviewCount: 386,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Portable Speaker" },
            { name: "Connectivity", value: "Bluetooth 5.1" },
            { name: "Battery Life", value: "Up to 20 hours" },
            { name: "Water Resistance", value: "IP67" },
        ],
    }),

    createProduct({
        id: "bowers-wilkins-px7-s2e",
        title: "Bowers & Wilkins Px7 S2e",
        description:
            "Premium wireless headphones engineered for detailed sound and sophisticated everyday listening.",
        brand: "Bowers & Wilkins",
        category: "audio",
        price: 399,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 89,
        newStatus: false,
        inStock: false,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.2" },
            { name: "Battery Life", value: "Up to 30 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    createProduct({
        id: "audio-technica-ath-m50xbt2",
        title: "Audio-Technica ATH-M50xBT2",
        description:
            "Wireless studio-inspired headphones offering accurate sound reproduction for music and content creation.",
        brand: "Audio-Technica",
        category: "audio",
        price: 199,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 265,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear" },
            { name: "Connectivity", value: "Bluetooth 5.0" },
            { name: "Battery Life", value: "Up to 50 hours" },
            { name: "Driver", value: "45 mm" },
        ],
    }),

    createProduct({
        id: "samsung-galaxy-buds3-pro",
        title: "Samsung Galaxy Buds3 Pro",
        description:
            "Premium wireless earbuds with adaptive sound, intelligent noise control and a compact charging case.",
        brand: "Samsung",
        category: "audio",
        price: 249,
        oldPrice: 269,
        rating: 4.6,
        reviewCount: 153,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Type", value: "In-ear" },
            { name: "Connectivity", value: "Bluetooth 5.4" },
            { name: "Battery Life", value: "Up to 7 hours" },
            { name: "Noise Cancellation", value: "Active ANC" },
        ],
    }),

    // ACCESSORIES вЂ” 14 products

    createProduct({
        id: "logitech-mx-master-3s",
        title: "Logitech MX Master 3S",
        description:
            "An ergonomic wireless mouse designed for precision, productivity and comfortable long working sessions.",
        brand: "Logitech",
        category: "accessories",
        price: 99,
        oldPrice: 119,
        rating: 4.9,
        reviewCount: 472,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Connectivity", value: "Bluetooth, USB Receiver" },
            { name: "DPI", value: "Up to 8000" },
            { name: "Battery Life", value: "Up to 70 days" },
            { name: "Buttons", value: "7" },
        ],
    }),

    createProduct({
        id: "keychron-k2-pro",
        title: "Keychron K2 Pro",
        description:
            "A compact mechanical keyboard with customizable keys and a versatile wireless connection.",
        brand: "Keychron",
        category: "accessories",
        price: 109,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 218,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Layout", value: "75%" },
            { name: "Switch Type", value: "Mechanical" },
            { name: "Connectivity", value: "Bluetooth, USB-C" },
            { name: "Backlight", value: "RGB" },
        ],
    }),

    createProduct({
        id: "logitech-brio-4k",
        title: "Logitech Brio 4K",
        description:
            "A professional webcam delivering sharp video quality for meetings, streaming and remote collaboration.",
        brand: "Logitech",
        category: "accessories",
        price: 169,
        oldPrice: 199,
        rating: 4.6,
        reviewCount: 147,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Resolution", value: "4K Ultra HD" },
            { name: "Frame Rate", value: "Up to 90 FPS" },
            { name: "Connection", value: "USB-C" },
            { name: "Microphone", value: "Dual Integrated" },
        ],
    }),

    createProduct({
        id: "anker-737-power-bank",
        title: "Anker 737 Power Bank",
        description:
            "A high-capacity portable charger designed to power laptops, smartphones and other USB-C devices.",
        brand: "Anker",
        category: "accessories",
        price: 129,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 321,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Capacity", value: "24000 mAh" },
            { name: "Output", value: "140 W" },
            { name: "Ports", value: "2 Г— USB-C, 1 Г— USB-A" },
            { name: "Display", value: "Digital Display" },
        ],
    }),

    createProduct({
        id: "samsung-t7-shield-2tb",
        title: "Samsung T7 Shield 2TB",
        description:
            "A durable portable SSD offering fast data transfers and extra protection for files on the move.",
        brand: "Samsung",
        category: "accessories",
        price: 179,
        oldPrice: 199,
        rating: 4.9,
        reviewCount: 294,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Capacity", value: "2 TB" },
            { name: "Interface", value: "USB 3.2 Gen 2" },
            { name: "Read Speed", value: "Up to 1050 MB/s" },
            { name: "Protection", value: "IP65" },
        ],
    }),

    createProduct({
        id: "sandisk-extreme-pro-1tb",
        title: "SanDisk Extreme Pro 1TB",
        description:
            "A fast portable storage drive designed for photographers, creators and demanding everyday use.",
        brand: "SanDisk",
        category: "accessories",
        price: 139,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 186,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Capacity", value: "1 TB" },
            { name: "Interface", value: "USB 3.2 Gen 2" },
            { name: "Read Speed", value: "Up to 2000 MB/s" },
            { name: "Protection", value: "IP65" },
        ],
    }),

    createProduct({
        id: "belkin-boostcharge-pro-3in1",
        title: "Belkin BoostCharge Pro 3-in-1",
        description:
            "A convenient wireless charging station for compatible smartphones, earbuds and smartwatches.",
        brand: "Belkin",
        category: "accessories",
        price: 149,
        oldPrice: 169,
        rating: 4.6,
        reviewCount: 112,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Wireless Charger" },
            { name: "Charging Standard", value: "Qi2" },
            { name: "Devices", value: "3" },
            { name: "Power", value: "Up to 15 W" },
        ],
    }),

    createProduct({
        id: "elgato-stream-deck-mk2",
        title: "Elgato Stream Deck MK.2",
        description:
            "A customizable control pad that simplifies streaming, productivity workflows and creative shortcuts.",
        brand: "Elgato",
        category: "accessories",
        price: 149,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 201,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Keys", value: "15 Customizable LCD Keys" },
            { name: "Connection", value: "USB-C" },
            { name: "Software", value: "Stream Deck App" },
            { name: "Compatibility", value: "Windows, macOS" },
        ],
    }),

    createProduct({
        id: "razer-kiyo-pro-ultra",
        title: "Razer Kiyo Pro Ultra",
        description:
            "A premium webcam with a large sensor for detailed video in streaming and professional calls.",
        brand: "Razer",
        category: "accessories",
        price: 299,
        oldPrice: 329,
        rating: 4.5,
        reviewCount: 76,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Resolution", value: "4K" },
            { name: "Frame Rate", value: "Up to 30 FPS" },
            { name: "Connection", value: "USB 3.0" },
            { name: "Sensor", value: "1/1.2-inch CMOS" },
        ],
    }),

    createProduct({
        id: "logitech-lift-vertical",
        title: "Logitech Lift Vertical",
        description:
            "An ergonomic vertical mouse designed to encourage a more natural hand position during work.",
        brand: "Logitech",
        category: "accessories",
        price: 79,
        oldPrice: null,
        rating: 4.6,
        reviewCount: 164,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Connectivity", value: "Bluetooth, USB Receiver" },
            { name: "DPI", value: "Up to 4000" },
            { name: "Design", value: "Vertical Ergonomic" },
            { name: "Buttons", value: "6" },
        ],
    }),

    createProduct({
        id: "anker-737-usb-c-hub",
        title: "Anker 555 USB-C Hub",
        description:
            "A compact multiport adapter that expands laptop connectivity for displays, storage and peripherals.",
        brand: "Anker",
        category: "accessories",
        price: 79,
        oldPrice: 99,
        rating: 4.5,
        reviewCount: 138,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Ports", value: "8-in-1" },
            { name: "Video Output", value: "4K HDMI" },
            { name: "Power Delivery", value: "Up to 85 W" },
            { name: "Connection", value: "USB-C" },
        ],
    }),

    createProduct({
        id: "apple-magic-keyboard",
        title: "Apple Magic Keyboard",
        description:
            "A slim wireless keyboard with a precise typing experience and seamless integration with Apple devices.",
        brand: "Apple",
        category: "accessories",
        price: 99,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 243,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Layout", value: "Full-size" },
            { name: "Connectivity", value: "Bluetooth" },
            { name: "Battery", value: "Rechargeable" },
            { name: "Compatibility", value: "macOS, iPadOS" },
        ],
    }),

    createProduct({
        id: "sandisk-ultra-microsd-512",
        title: "SanDisk Ultra microSD 512GB",
        description:
            "High-capacity memory card for expanding storage in compatible cameras, tablets and mobile devices.",
        brand: "SanDisk",
        category: "accessories",
        price: 49,
        oldPrice: 59,
        rating: 4.7,
        reviewCount: 412,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Capacity", value: "512 GB" },
            { name: "Speed Class", value: "U1, Class 10" },
            { name: "Read Speed", value: "Up to 150 MB/s" },
            { name: "Format", value: "microSDXC" },
        ],
    }),

    createProduct({
        id: "anker-prime-100w-charger",
        title: "Anker Prime 100W Charger",
        description:
            "A compact high-output wall charger for powering laptops, phones and tablets from one adapter.",
        brand: "Anker",
        category: "accessories",
        price: 89,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 97,
        newStatus: true,
        inStock: false,
        specifications: [
            { name: "Maximum Output", value: "100 W" },
            { name: "Ports", value: "2 Г— USB-C, 1 Г— USB-A" },
            { name: "Technology", value: "GaN" },
            { name: "Fast Charging", value: "Power Delivery" },
        ],
    }),

    // GAMING вЂ” 12 products

    createProduct({
        id: "sony-playstation-5-slim",
        title: "Sony PlayStation 5 Slim",
        description:
            "A powerful home gaming console with fast loading, immersive graphics and a large library of games.",
        brand: "Sony",
        category: "gaming",
        price: 499,
        oldPrice: 549,
        rating: 4.9,
        reviewCount: 734,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Storage", value: "1 TB SSD" },
            { name: "Resolution", value: "Up to 4K" },
            { name: "Drive", value: "Disc Edition" },
            { name: "Connectivity", value: "Wi-Fi, Bluetooth" },
        ],
    }),

    createProduct({
        id: "microsoft-xbox-series-x",
        title: "Xbox Series X",
        description:
            "A next-generation console built for high-performance gaming, fast loading and detailed visuals.",
        brand: "Microsoft",
        category: "gaming",
        price: 499,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 612,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Storage", value: "1 TB SSD" },
            { name: "Resolution", value: "Up to 4K" },
            { name: "Frame Rate", value: "Up to 120 FPS" },
            { name: "Drive", value: "4K UHD Blu-ray" },
        ],
    }),

    createProduct({
        id: "nintendo-switch-oled",
        title: "Nintendo Switch OLED",
        description:
            "A versatile gaming console with a vivid OLED screen and the flexibility to play at home or on the go.",
        brand: "Nintendo",
        category: "gaming",
        price: 349,
        oldPrice: 379,
        rating: 4.9,
        reviewCount: 825,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Display", value: "7-inch OLED" },
            { name: "Storage", value: "64 GB" },
            { name: "Play Modes", value: "TV, Tabletop, Handheld" },
            { name: "Battery Life", value: "4.5вЂ“9 hours" },
        ],
    }),

    createProduct({
        id: "razer-blackwidow-v4",
        title: "Razer BlackWidow V4",
        description:
            "A mechanical gaming keyboard with responsive switches, customizable lighting and dedicated media controls.",
        brand: "Razer",
        category: "gaming",
        price: 189,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 173,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Switch Type", value: "Mechanical" },
            { name: "Layout", value: "Full-size" },
            { name: "Backlight", value: "RGB Chroma" },
            { name: "Connection", value: "USB-C" },
        ],
    }),

    createProduct({
        id: "steelseries-arctis-nova-7",
        title: "SteelSeries Arctis Nova 7",
        description:
            "A versatile wireless gaming headset with immersive audio and simultaneous wireless connectivity.",
        brand: "SteelSeries",
        category: "gaming",
        price: 179,
        oldPrice: 199,
        rating: 4.7,
        reviewCount: 246,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear Gaming Headset" },
            { name: "Connectivity", value: "2.4 GHz, Bluetooth" },
            { name: "Battery Life", value: "Up to 38 hours" },
            { name: "Microphone", value: "Retractable" },
        ],
    }),

    createProduct({
        id: "logitech-g-pro-x-superlight-2",
        title: "Logitech G Pro X Superlight 2",
        description:
            "An ultra-lightweight wireless gaming mouse engineered for precision and competitive performance.",
        brand: "Logitech",
        category: "gaming",
        price: 159,
        oldPrice: null,
        rating: 4.9,
        reviewCount: 329,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Sensor", value: "HERO 2" },
            { name: "DPI", value: "Up to 32000" },
            { name: "Weight", value: "60 g" },
            { name: "Connectivity", value: "LIGHTSPEED Wireless" },
        ],
    }),

    createProduct({
        id: "asus-rog-ally-x",
        title: "ASUS ROG Ally X",
        description:
            "A portable Windows gaming device built for playing PC games wherever you go.",
        brand: "ASUS",
        category: "gaming",
        price: 799,
        oldPrice: null,
        rating: 4.7,
        reviewCount: 119,
        newStatus: true,
        inStock: true,
        specifications: [
            { name: "Processor", value: "AMD Ryzen Z1 Extreme" },
            { name: "Memory", value: "24 GB" },
            { name: "Storage", value: "1 TB SSD" },
            { name: "Display", value: "7-inch 120 Hz" },
        ],
    }),

    createProduct({
        id: "corsair-icue-4000x-rgb",
        title: "Corsair iCUE 4000X RGB",
        description:
            "A stylish PC case with tempered glass panels, customizable lighting and efficient airflow.",
        brand: "Corsair",
        category: "gaming",
        price: 139,
        oldPrice: 159,
        rating: 4.6,
        reviewCount: 88,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Form Factor", value: "Mid Tower" },
            { name: "Motherboard Support", value: "ATX, Micro-ATX, Mini-ITX" },
            { name: "Side Panel", value: "Tempered Glass" },
            { name: "Fans", value: "3 Г— 120 mm RGB" },
        ],
    }),

    createProduct({
        id: "elgato-hd60-x",
        title: "Elgato HD60 X",
        description:
            "A capture card for recording and streaming console gameplay with high-quality video passthrough.",
        brand: "Elgato",
        category: "gaming",
        price: 199,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 142,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Capture Resolution", value: "Up to 4K30" },
            { name: "Passthrough", value: "4K60 HDR10" },
            { name: "Connection", value: "USB 3.0" },
            { name: "Compatibility", value: "PC, PlayStation, Xbox" },
        ],
    }),

    createProduct({
        id: "thrustmaster-t300-rs-gt",
        title: "Thrustmaster T300 RS GT",
        description:
            "A force-feedback racing wheel designed to bring a realistic driving experience to compatible games.",
        brand: "Thrustmaster",
        category: "gaming",
        price: 399,
        oldPrice: 449,
        rating: 4.7,
        reviewCount: 157,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Rotation", value: "1080 degrees" },
            { name: "Feedback", value: "Force Feedback" },
            { name: "Pedals", value: "3 Included" },
            { name: "Compatibility", value: "PlayStation, PC" },
        ],
    }),

    createProduct({
        id: "hyperx-cloud-iii-wireless",
        title: "HyperX Cloud III Wireless",
        description:
            "A comfortable wireless gaming headset with immersive sound and long-lasting battery performance.",
        brand: "HyperX",
        category: "gaming",
        price: 169,
        oldPrice: null,
        rating: 4.8,
        reviewCount: 211,
        newStatus: false,
        inStock: true,
        specifications: [
            { name: "Type", value: "Over-ear Gaming Headset" },
            { name: "Connectivity", value: "2.4 GHz Wireless" },
            { name: "Battery Life", value: "Up to 120 hours" },
            { name: "Microphone", value: "Detachable" },
        ],
    }),

    createProduct({
        id: "razer-kishi-ultra",
        title: "Razer Kishi Ultra",
        description:
            "A premium mobile gaming controller designed to provide console-style controls on compatible devices.",
        brand: "Razer",
        category: "gaming",
        price: 149,
        oldPrice: null,
        rating: 4.5,
        reviewCount: 68,
        newStatus: true,
        inStock: false,
        specifications: [
            { name: "Connection", value: "USB-C" },
            { name: "Compatibility", value: "Android, iPhone 15 and newer" },
            { name: "Controls", value: "Analog Sticks, Triggers, Buttons" },
            { name: "Features", value: "Haptic Feedback" },
        ],
    }),
];
