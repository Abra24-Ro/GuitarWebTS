import React, { useState, useEffect } from "react";
import type { Product, CartItem } from "../interface/data.interface";
import { CartContext } from "./CartContext";

interface CartProviderProps {
  children: React.ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    return JSON.parse(localStorage.getItem("cart") || "[]") as CartItem[];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const itemIndex = prev.findIndex(item => item.id === product.id);

      if (itemIndex >= 0) {
        return prev.map((item, index) =>
          index === itemIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      const newItem: CartItem = { ...product, quantity: 1 };
      return [...prev, newItem];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, amount: number) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.min(5, Math.max(1, item.quantity + amount)),
            }
          : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, setCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};
