"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { products, type Product } from "@/lib/products";

export type CartItem = { productId: string; quantity: number };
type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product, quantity?: number) => boolean;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "shopease-cart-v1";
const CART_EVENT = "shopease-cart-change";
const EMPTY_CART = "[]";

function getCartSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function parseCart(serialized: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item): CartItem[] => {
      const product = products.find((entry) => entry.id === item?.productId);
      if (!product || !Number.isInteger(item?.quantity) || item.quantity < 1 || product.stock < 1) return [];
      return [{ productId: product.id, quantity: Math.min(item.quantity, product.stock) }];
    });
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Keep the cart unchanged if browser storage is unavailable.
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const serializedCart = useSyncExternalStore(subscribeToCart, getCartSnapshot, () => EMPTY_CART);
  const items = useMemo(() => parseCart(serializedCart), [serializedCart]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    addItem: (product, quantity = 1) => {
      if (product.stock < 1 || quantity < 1) return false;
      const existing = items.find((item) => item.productId === product.id);
      if ((existing?.quantity ?? 0) + quantity > product.stock) return false;
      writeCart(existing
        ? items.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...items, { productId: product.id, quantity }]);
      return true;
    },
    setQuantity: (productId, quantity) => {
      if (quantity < 1) return;
      const product = products.find((entry) => entry.id === productId);
      if (!product || quantity > product.stock) return;
      writeCart(items.map((item) => item.productId === productId ? { ...item, quantity } : item));
    },
    removeItem: (productId) => writeCart(items.filter((item) => item.productId !== productId)),
    clearCart: () => writeCart([]),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside StoreProvider");
  return context;
}