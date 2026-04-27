import { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCart';
import { ProductList } from './components/ProductList';
import { FilterBar } from './components/FilterBar';
import { CartDrawer } from './components/CartDrawer';
import { ConfirmationModal } from './components/ConfirmationModal';
import type { Product } from './types/ecommerce';
import './App.css';

function App() {
  const [category, setCategory] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState<Product | null>(null);

  const { products, loading } = useProducts(category, search);
  const { cart, addToCart, removeFromCart, updateQuantity, total, itemsCount } = useCart();

  const handleConfirmAddToCart = () => {
    if (pendingProduct) {
      addToCart(pendingProduct);
      setPendingProduct(null);

    }
  };

  return (
    <div className="App">
      <header className="main-header">
        <div className="brand-name">NexShop</div>
        <button
          className="cart-button"
          onClick={() => setIsCartOpen(true)}
        >
          <span>🛒</span>
          <span>Carrito</span>
          {itemsCount > 0 && (
            <span className="badge">{itemsCount}</span>
          )}
        </button>
      </header>

      <main>
        <FilterBar
          onCategoryChange={setCategory}
          onSearchChange={setSearch}
        />

        <ProductList
          products={products}
          loading={loading}
          onAddToCart={(product) => setPendingProduct(product)}
        />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        total={total}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />

      <ConfirmationModal
        product={pendingProduct}
        onConfirm={handleConfirmAddToCart}
        onCancel={() => setPendingProduct(null)}
      />
    </div>
  );
}

export default App;
