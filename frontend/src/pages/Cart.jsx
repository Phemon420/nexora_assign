import { useState, useEffect } from 'react';
import { cartAPI } from '../api/cart';

const Cart = ({ onNavigateToProducts, onNavigateToInvoice }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [payLoading, setPayLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const cartData = await cartAPI.getCart();
      setCart(cartData);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await cartAPI.removeFromCart(productId);
      await loadCart();
      alert('Item removed from cart!');
    } catch (error) {
      alert('Failed to remove item from cart.');
      console.error('Remove from cart error:', error);
    }
  };

  const handleQuantityChange = async (productId, change) => {
    if (change === 0) return;

    setUpdateLoading(productId);
    try {
      // If decreasing quantity to 0 or below, remove the item
      const currentItem = cart.items.find(item => item.productId === productId);
      if (currentItem && currentItem.qty + change <= 0) {
        await cartAPI.removeFromCart(productId);
      } else {
        // Add positive or negative quantity
        await cartAPI.addToCart(productId, change);
      }
      await loadCart();
    } catch (error) {
      alert('Failed to update quantity.');
      console.error('Update quantity error:', error);
    } finally {
      setUpdateLoading(null);
    }
  };

  const handlePay = async () => {
    setPayLoading(true);
    try {
      const invoiceData = await cartAPI.checkout();
      onNavigateToInvoice(invoiceData);
    } catch (error) {
      alert('Failed to generate invoice. Please try again.');
      console.error('Checkout error:', error);
    } finally {
      setPayLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-black text-xl">Loading cart...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Shopping Cart</h1>
          <button
            onClick={onNavigateToProducts}
            className="px-4 py-2 bg-black text-white hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        {cart.items.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl text-black mb-4">Your cart is empty</h2>
            <button
              onClick={onNavigateToProducts}
              className="px-6 py-3 bg-black text-white hover:bg-gray-800"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="bg-white border border-gray-300 p-6">
              <h2 className="text-lg font-bold text-black mb-4">Items in your cart:</h2>
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.productId} className="flex items-center justify-between p-4 border border-gray-200">
                    <div className="flex-1">
                      <h3 className="font-medium text-black">{item.title}</h3>
                      <div className="text-sm text-gray-600 mt-1">
                        Price: ${item.price}
                      </div>
                      <div className="font-bold text-black mt-1">
                        Subtotal: ${item.subtotal?.toFixed(2)}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuantityChange(item.productId, -1)}
                          disabled={updateLoading === item.productId}
                          className="w-8 h-8 border border-black text-black hover:bg-black hover:text-white flex items-center justify-center disabled:opacity-50"
                        >
                          -
                        </button>
                        <span className="mx-2 text-black font-medium min-w-[2rem] text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.productId, 1)}
                          disabled={updateLoading === item.productId}
                          className="w-8 h-8 border border-black text-black hover:bg-black hover:text-white flex items-center justify-center disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveItem(item.productId)}
                        className="px-4 py-2 bg-red-600 text-white hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total and Pay */}
            <div className="bg-white border border-gray-300 p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-black">Total:</span>
                <span className="text-2xl font-bold text-black">${cart.total?.toFixed(2)}</span>
              </div>
              <button
                onClick={handlePay}
                disabled={payLoading}
                className="w-full py-3 bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 text-lg font-medium"
              >
                {payLoading ? 'Processing...' : 'Pay Now'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;