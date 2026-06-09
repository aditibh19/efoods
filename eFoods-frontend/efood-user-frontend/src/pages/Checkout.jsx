import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, fetchCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  const navigate = useNavigate();
  const items = cart?.items || [];

  const total = items.reduce(
    (acc, item) => acc + (item.menuItem?.price || 0) * item.quantity,
    0
  );

  const handleCheckout = async () => {
    setError('');

    if (!address || !city || !postalCode || !country) {
      setError('Please fill all shipping fields');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }
    if (!user?._id) {
      setError('You must be logged in');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        userId: user._id,
        shippingInfo: { address, city, postalCode, country },
      };

      console.log('Placing order:', orderData);
      const res = await API.post('/orders', orderData);
      console.log('Order response:', res.data);

      const orderId = res.data._id || res.data.orderId || res.data.id;

      if (!orderId) {
        setError('Order created but no ID returned. Check browser console.');
        return;
      }

      await fetchCart();
      navigate('/placeorder', { state: { orderId } });

    } catch (err) {
      console.error('Checkout error:', err);
      const msg = err.response?.data?.message || err.message || 'Checkout failed';
      setError(`Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#18230F] py-10 px-4 text-white">
      <div className="max-w-4xl mx-auto p-8 bg-[#27391C] rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold text-center text-[#1F7D53] mb-8">Checkout</h2>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-xl text-red-300 text-center font-medium">
            {error}
          </div>
        )}

        {items.length === 0 ? (
          <div className="text-center py-8 text-[#A0DAB8]">
            <p className="text-xl mb-4">Your cart is empty</p>
            <button
              onClick={() => navigate('/restaurants')}
              className="px-6 py-3 bg-[#1F7D53] hover:bg-[#255F38] rounded-lg transition-colors"
            >
              Browse Restaurants
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-[#255F38] text-white px-5 py-4 rounded-xl shadow-md"
                >
                  <div>
                    <p className="font-semibold text-lg">{item.menuItem?.name}</p>
                    <p className="text-sm opacity-80">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-xl font-bold">
                    Rs. {((item.menuItem?.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-[#A0DAB8]">Address</label>
                <input type="text" className="w-full p-3 rounded-xl bg-transparent border border-[#1F7D53] focus:outline-none focus:ring-2 focus:ring-[#1F7D53] text-white"
                  value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street Address" />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-[#A0DAB8]">City</label>
                <input type="text" className="w-full p-3 rounded-xl bg-transparent border border-[#1F7D53] focus:outline-none focus:ring-2 focus:ring-[#1F7D53] text-white"
                  value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-[#A0DAB8]">Postal Code</label>
                <input type="text" className="w-full p-3 rounded-xl bg-transparent border border-[#1F7D53] focus:outline-none focus:ring-2 focus:ring-[#1F7D53] text-white"
                  value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal Code" />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-[#A0DAB8]">Country</label>
                <input type="text" className="w-full p-3 rounded-xl bg-transparent border border-[#1F7D53] focus:outline-none focus:ring-2 focus:ring-[#1F7D53] text-white"
                  value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" />
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
              <p className="text-2xl font-bold text-[#A0DAB8]">
                Total: Rs. {total.toFixed(2)}
              </p>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-[#1F7D53] hover:bg-[#255F38] text-white'
                }`}
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;