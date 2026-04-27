import { useState, useEffect } from "react";
import type { Product } from "../types/ecommerce";

const API_URL = "http://localhost:3000/api/products";

export const useProducts = (category?: string, search?: string) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const query = new URLSearchParams();
                if (category) query.append("category", category);
                if (search) query.append("search", search);

                const response = await fetch(`${API_URL}?${query.toString()}`);
                if (!response.ok) throw new Error("Failed to fetch products");
                
                const json = await response.json();
                setProducts(json.data);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [category, search]); // Reacciona a cambios en filtros

    return { products, loading, error };
};
