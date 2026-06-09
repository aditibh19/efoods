import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, fetchCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?._id) fetchCart(user._id);
  }, [user]);

  return (
    <div className="min-h-screen bg-[#ECE852] p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-center text-[#5CB338] mb-6">
          Shopping Cart ({cart.length} items)
        </h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No items in cart.</p>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-50 border px-4 py-3 rounded-lg"
                >
                  <div>
                    <p className="text-lg font-medium">{item.menuItem?.name}</p>
                    <p className="text-sm text-gray-500">
                      LKR {item.menuItem?.price?.toFixed(2)} per item
                    </p>
                  </div>
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm font-semibold">
                    {item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center border-t pt-4">
              <p className="text-xl font-bold">Total:</p>
              <p className="text-xl font-bold text-[#5CB338]">
                LKR {totalPrice.toFixed(2)}
              </p>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => navigate('/restaurants')}
                className="px-6 py-2 border rounded hover:bg-gray-100"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => navigate('/checkout')}
                className="px-6 py-2 bg-[#5CB338] text-white rounded hover:bg-green-700"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;