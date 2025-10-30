import { useState } from 'react';
import { cartAPI } from '../api/cart';

const ProductCard = ({ product, cartItems, onCartUpdate }) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const isInCart = cartItems.some(item => item.productId === product.id);

  const handleQuantityChange = (change) => {
    const newQty = quantity + change;
    if (newQty >= 1) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await cartAPI.addToCart(product.id, quantity);
      alert(`Added ${quantity} ${product.title} to cart!`);
      setQuantity(1);
      onCartUpdate();
    } catch (error) {
      alert('Failed to add to cart. Please make sure you are logged in.');
      console.error('Add to cart error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromCart = async () => {
    setLoading(true);
    try {
      await cartAPI.removeFromCart(product.id);
      alert(`Removed ${product.title} from cart!`);
      onCartUpdate();
    } catch (error) {
      alert('Failed to remove from cart.');
      console.error('Remove from cart error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-300 p-4 flex flex-col h-full">
      <div className="flex-1 flex flex-col">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain mb-4"
        />

        <h3 className="text-lg font-medium text-black mb-2 line-clamp-2">
          {product.title}
        </h3>

        <p className="text-xl font-bold text-black mb-4">
          ${product.price}
        </p>
      </div>

      <div className="mt-auto">
        {!isInCart ? (
          <>
            <div className="flex items-center justify-center mb-4">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-8 h-8 border border-black text-black hover:bg-black hover:text-white flex items-center justify-center"
              >
                -
              </button>
              <span className="mx-4 text-black font-medium">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-8 h-8 border border-black text-black hover:bg-black hover:text-white flex items-center justify-center"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={loading}
              className="w-full py-2 bg-black text-white hover:bg-gray-800 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Adding...' : 'Add to Cart'}
            </button>
          </>
        ) : (
          <button
            onClick={handleRemoveFromCart}
            disabled={loading}
            className="w-full py-2 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Removing...' : 'Remove from Cart'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;