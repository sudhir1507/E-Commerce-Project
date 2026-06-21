import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { cartApi } from '../api/cartApi.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [], subtotal: 0, totalItems: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [], subtotal: 0, totalItems: 0 });
      return;
    }
    setLoading(true);
    try {
      const data = await cartApi.getCart();
      setCart(data);
    } catch {
      setCart({ items: [], subtotal: 0, totalItems: 0 });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const data = await cartApi.addItem(productId, quantity);
    setCart(data);
    return data;
  };

  const updateQuantity = async (productId, quantity) => {
    const data = await cartApi.updateItem(productId, quantity);
    setCart(data);
    return data;
  };

  const removeFromCart = async (productId) => {
    const data = await cartApi.removeItem(productId);
    setCart(data);
    return data;
  };

  const clearCart = async () => {
    const data = await cartApi.clearCart();
    setCart(data);
    return data;
  };

  const value = useMemo(
    () => ({
      cart,
      loading,
      itemCount: cart.totalItems || cart.items?.length || 0,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      refreshCart: fetchCart,
    }),
    [cart, loading, fetchCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
