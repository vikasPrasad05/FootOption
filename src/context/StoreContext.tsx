"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/data/products";
import { INITIAL_SETTINGS, loadStoreSettings } from "@/data/adminStore";

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  freeShippingThreshold: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isInnerCircleOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openInnerCircle: () => void;
  closeInnerCircle: () => void;
  addToCart: (product: Product, size?: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "footoption_cart_v1";
export const FREE_SHIPPING_THRESHOLD = 4999;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(
    INITIAL_SETTINGS.freeShippingThreshold
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isInnerCircleOpen, setIsInnerCircleOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
    const syncSettings = () => {
      setFreeShippingThreshold(loadStoreSettings().freeShippingThreshold);
    };
    syncSettings();
    window.addEventListener("footoption:store-updated", syncSettings);
    setHydrated(true);
    return () =>
      window.removeEventListener("footoption:store-updated", syncSettings);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, hydrated]);

  const addToCart = (product: Product, size = "UK 9", openDrawer = true) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    if (openDrawer) setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        freeShippingThreshold,
        isCartOpen,
        isSearchOpen,
        isInnerCircleOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        openInnerCircle: () => setIsInnerCircleOpen(true),
        closeInnerCircle: () => setIsInnerCircleOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

