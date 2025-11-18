import { createContext } from "react";
import type { CartItem, Product } from "../interface/data.interface";

export interface CartContextType {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, amount: number) => void;
}

export const CartContext = createContext<CartContextType | null>(null);
