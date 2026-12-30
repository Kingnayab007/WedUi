'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  tier: string;
  price?: number;
  image?: string;
  href: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  pricedSubtotal: number;
  hasUnpriced: boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  hasItem: (id: string) => boolean;
}

const STORAGE_KEY = 'aurainvite_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage failures
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures
    }
  }, [items, hydrated]);

  const addItem = useCallback((incoming: Omit<CartItem, 'qty'>) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === incoming.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], ...incoming, qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...incoming, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.min(20, qty) } : i)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const hasItem = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  const value = useMemo<CartContextValue>(() => {
    const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
    const pricedSubtotal = items.reduce((sum, i) => sum + (i.price ?? 0) * i.qty, 0);
    const hasUnpriced = items.some((i) => i.price === undefined);
    return {
      items,
      totalCount,
      pricedSubtotal,
      hasUnpriced,
      isOpen,
      setIsOpen,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      hasItem,
    };
  }, [items, isOpen, addItem, removeItem, updateQty, clearCart, hasItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
