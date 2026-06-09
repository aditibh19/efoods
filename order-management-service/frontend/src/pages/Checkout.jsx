import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

const Checkout = () => {
  const { cart, fetchCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const handleChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleCheckout = async () => {
    const { address, city, postalCode, country } = shippingInfo;
    if (!address || !city || !postalCode || !country) {
      return alert("Please fill in all shipping fields");
    }
    if (cart.length === 0) return alert("Your cart is empty");

    setLoading(true);
    try {
      const orderData = {
        userId: user._id,
        shippingInfo,
      };

      await API.post('/orders', orderData);
      clearCart(user._id);
      alert('Order placed successfully!');
      navigate('/');
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Checkout failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECE852] py-10 px-4">
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-[#5CB338] mb-6 text-center">Checkout</h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-[#FFC145] text-white px-4 py-3 rounded-lg shadow"
                >
                  <div>
                    <p className="font-semibold">{item.menuItem?.name}</p>
                    <p className="text-sm">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-lg font-bold">
                    Rs. {((item.menuItem?.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Shipping Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#5CB338]">Shipping Information</h3>

              <input
                name="address"
                value={shippingInfo.address}
                onChange={handleChange}
                placeholder="Street Address"
                className="w-full border-2 border-[#5CB338] p-3 rounded focus:outline-none focus:ring-2 focus:ring-[#5CB338]"
              />
              <input
                name="city"
                value={shippingInfo.city}
                onChange={handleChange}
                placeholder="City"
                className="w-full border-2 border-[#5CB338] p-3 rounded focus:outline-none focus:ring-2 focus:ring-[#5CB338]"
              />
              <input
                name="postalCode"
                value={shippingInfo.postalCode}
                onChange={handleChange}
                placeholder="Postal Code"
                className="w-full border-2 border-[#5CB338] p-3 rounded focus:outline-none focus:ring-2 focus:ring-[#5CB338]"
              />
              <input
                name="country"
                value={shippingInfo.country}
                onChange={handleChange}
                placeholder="Country"
                className="w-full border-2 border-[#5CB338] p-3 rounded focus:outline-none focus:ring-2 focus:ring-[#5CB338]"
              />
            </div>

            {/* Total & Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <p className="text-xl font-bold text-[#FB4141]">
                Total: Rs. {totalPrice.toFixed(2)}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/cart')}
                  className="px-6 py-3 border rounded font-semibold hover:bg-gray-100"
                >
                  Back to Cart
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className={`px-6 py-3 rounded font-semibold transition-colors ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-[#5CB338] text-white hover:bg-green-700'
                  }`}
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;