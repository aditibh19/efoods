import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import API from '../utils/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });

  const fetchCart = async () => {
    try {
      if (!user?._id) return;
      const res = await API.get(`/cart/${user._id}`);
      // backend may return { items: [...] } or just an array
      if (Array.isArray(res.data)) {
        setCart({ items: res.data });
      } else {
        setCart({ items: res.data.items || [] });
      }
    } catch (err) {
      console.error("Fetch cart error:", err);
    }
  };

  const addToCart = async (item) => {
    try {
      await API.post('/cart', item);
      await fetchCart();
    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  const updateItemQty = async (restaurantId, menuItemId, quantity) => {
    try {
      await API.put(`/cart/${user._id}`, { restaurantId, menuItemId, quantity });
      await fetchCart();
    } catch (err) {
      console.error("Update item quantity error:", err);
    }
  };

  const removeFromCart = async (restaurantId, menuItemId) => {
    try {
      await API.delete(`/cart/${user._id}/${restaurantId}/${menuItemId}`);
      await fetchCart();
    } catch (err) {
      console.error("Remove from cart error:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, updateItemQty, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);