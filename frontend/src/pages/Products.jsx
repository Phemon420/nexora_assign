import { useState, useEffect } from 'react';
import { productsAPI } from '../api/products';
import { cartAPI } from '../api/cart';
import { tokenStorage } from '../api/token';
import ProductCard from '../components/ProductCard';

const Products = ({ onLogout, onNavigateToCart }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const cartData = await cartAPI.getCart();
      setCart(cartData);
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  };


  const handleLogout = () => {
    tokenStorage.removeToken();
    onLogout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-black text-xl">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Product Store</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateToCart}
              className="relative p-2 hover:bg-gray-100"
            >
              {/* Cart Icon */}
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.68 7.32a1 1 0 00.95 1.18h9.46a1 1 0 00.95-1.18L15 13M9 19v2a2 2 0 002 2h2a2 2 0 002-2v-2M9 19h6" />
              </svg>
              {cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.items.length}
                </span>
              )}
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-black text-white hover:bg-gray-800"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartItems={cart.items}
              onCartUpdate={loadCart}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;