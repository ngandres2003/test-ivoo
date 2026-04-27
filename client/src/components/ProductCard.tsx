import type { Product } from '../types/ecommerce';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

/**
 * ProductCard - Un componente de tarjeta de producto moderno y minimalista.
 * Diseñado con una estética tipo Apple/Stripe.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
}) => {
  const { name, category, price, images, rating } = product;
  const imageUrl = images[0];

  // Convertimos centavos a formato decimal legible
  const formattedPrice = (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return (
    <div className="premium-card">
      <div className="image-container">
        <img src={imageUrl || 'https://via.placeholder.com/400'} alt={name} className="product-image" />
        <div className="rating-badge">
          ⭐ {rating.toFixed(1)}
        </div>
      </div>
      
      <div className="content">
        <div className="header-info">
          <span className="category-text">{category.toUpperCase()}</span>
          <h3 className="product-name">{name}</h3>
        </div>
        
        <div className="footer-info">
          <span className="price-tag">{formattedPrice}</span>
          <button 
            className="action-button"
            onClick={() => onAddToCart(product)}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};
