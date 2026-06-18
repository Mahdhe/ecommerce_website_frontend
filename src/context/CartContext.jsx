import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product, options = {}) => {
    setCartItems(prev => {
      const key = `${product.id}-${JSON.stringify(options)}`;
      const existing = prev.find(i => i.cartKey === key);
      if (existing) return prev.map(i => i.cartKey === key ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, cartKey: key, qty: 1, selectedOptions: options }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (cartKey) =>
    setCartItems(prev => prev.filter(i => i.cartKey !== cartKey));

  const updateQty = (cartKey, qty) => {
    if (qty < 1) return removeFromCart(cartKey);
    setCartItems(prev => prev.map(i => i.cartKey === cartKey ? { ...i, qty } : i));
  };

  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, total, itemCount, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);