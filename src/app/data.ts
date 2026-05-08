export interface Data {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
}

export const productsData: Data[] = [
    {
        id: 1,
        name: "Aura Wireless Headphones",
        description: "Immersive sound with premium comfort and noise cancellation.",
        price: 299.99,
        image: "/product_1.png",
    },
    {
        id: 2,
        name: "Infinity Smartwatch",
        description: "Track your health and stay connected with elegant design.",
        price: 199.99,
        image: "/product_2.png"
    },
    {
        id: 3,
        name: "Classic White Sneaker",
        description: "Elevate your casual look with premium leather.",
        price: 120.00,
        image: "/product_3.png"
    },
    {
        id: 4,
        name: "Eco-Friendly Water Bottle",
        description: "Stay hydrated with this stylish, temperature-retaining bottle.",
        price: 35.00,
        image: "/product_1.png"
    },
    {
        id: 5,
        name: "Minimalist Leather Wallet",
        description: "Keep your essentials organized in this slim, premium wallet.",
        price: 55.00,
        image: "/product_2.png"
    },
    {
        id: 6,
        name: "Ergonomic Office Chair",
        description: "Upgrade your workspace with ultimate comfort and support.",
        price: 250.00,
        image: "/product_3.png"
    }
];
