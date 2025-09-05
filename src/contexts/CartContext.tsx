"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: number;
  name: string;
  price_cents: number; // store in cents for accuracy
  currency: "inr" | "usd";
  size?: string;
  qty: number;
  image?: string;
};

type CartCtx = {
  cart: CartItem[];
  wishlist: CartItem[];
  addToCart: (item: CartItem) => void;
  addToWishlist: (item: CartItem) => void;
  removeFromCart: (id: number, size?: string) => void;
  removeFromWishlist: (id: number) => void;
  clearCart: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const s = localStorage.getItem(key);
    return s ? (JSON.parse(s) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => read<CartItem[]>("cc_cart", []));
  const [wishlist, setWishlist] = useState<CartItem[]>(() => read<CartItem[]>("cc_wishlist", []));

  useEffect(() => write("cc_cart", cart), [cart]);
  useEffect(() => write("cc_wishlist", wishlist), [wishlist]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      // merge by id+size
      const idx = prev.findIndex(p => p.id === item.id && p.size === item.size);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + item.qty };
        return copy;
      }
      return [...prev, item];
    });
  };

  const addToWishlist = (item: CartItem) => {
    setWishlist((prev) => (prev.some(p => p.id === item.id) ? prev : [...prev, item]));
  };

  const removeFromCart = (id: number, size?: string) => {
    setCart(prev => prev.filter(p => !(p.id === id && p.size === size)));
  };

  const removeFromWishlist = (id: number) => setWishlist(prev => prev.filter(p => p.id !== id));

  const clearCart = () => setCart([]);

  const value = useMemo(() => ({
    cart, wishlist, addToCart, addToWishlist, removeFromCart, removeFromWishlist, clearCart
  }), [cart, wishlist]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used within <CartProvider>");
  return v;
};
