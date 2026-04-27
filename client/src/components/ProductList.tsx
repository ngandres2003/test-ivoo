import React from 'react';
import type { Product } from '../types/ecommerce';
import { ProductCard } from './ProductCard';

interface ProductListProps {
    products: Product[];
    loading: boolean;
    onAddToCart: (product: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, loading, onAddToCart }) => {
    if (loading) return <p>Cargando productos...</p>;
    if (products.length === 0) return <p>No se encontraron productos.</p>;

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '32px',
            padding: '0 40px 40px 40px',
            maxWidth: '1200px',
            margin: '0 auto'
        }}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
        </div>
    );
};
