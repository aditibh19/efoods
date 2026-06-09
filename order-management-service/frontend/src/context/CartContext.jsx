import { createContext, useContext, useState } from 'react';
import API from '../utils/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const fetchCart = async (userId) => {
    if (!userId) return;
    try {
      const res = await API.get(`/cart/${userId}`);
      setCart(res.data.items || []);
    } catch (err) {
      console.error('Fetch cart error:', err);
      setCart([]);
    }
  };

  const addToCart = async (item) => {
    try {
      await API.post('/cart/', item);
      await fetchCart(item.userId);
    } catch (err) {
      console.error('Add to cart error:', err);
    }
  };

  const clearCart = async (userId) => {
    try {
      await API.delete(`/cart/${userId}`);
      setCart([]);
    } catch (err) {
      console.error('Clear cart error:', err);
    }
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => 
    acc + (item.menuItem?.price || 0) * item.quantity, 0
  );

  return (
    <CartContext.Provider value={{ 
      cart, 
      fetchCart, 
      addToCart, 
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);