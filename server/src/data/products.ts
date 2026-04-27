import { Product } from "../types/ecommerce";

export let products: Product[] = [
    { id: "1", name: "MacBook Pro 16", description: "Laptop para desarrolladores", price: 250000, category: "electronics", stock: 15, images: [], rating: 4.9, tags: ["apple", "laptop"] },
    { id: "2", name: "Auriculares Sony WH-1000XM5", description: "Cancelación de ruido líder en la industria", price: 35000, category: "electronics", stock: 30, images: [], rating: 4.8, tags: ["audio", "bluetooth"] },
    { id: "3", name: "Monitor Dell UltraSharp 27", description: "Monitor 4K USB-C", price: 60000, category: "electronics", stock: 20, images: [], rating: 4.7, tags: ["monitor", "4k"] },
    { id: "4", name: "Camiseta de Algodón Orgánico", description: "Camiseta básica negra", price: 2500, category: "clothing", stock: 100, images: [], rating: 4.5, tags: ["ropa", "básico"] },
    { id: "5", name: "Set de Mancuernas Ajustables", description: "Hasta 24kg por mancuerna", price: 15000, category: "sports", stock: 10, images: [], rating: 4.6, tags: ["fitness", "gym"] },
    { id: "6", name: "Cafetera Espresso", description: "Bomba de 20 bares", price: 12000, category: "home", stock: 25, images: [], rating: 4.4, tags: ["cocina", "cafe"] }
];
