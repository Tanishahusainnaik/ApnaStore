import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price_cents: number;
  image_url: string | null;
  quantity: number;
};

type CartCtx = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotalCents: number;
};

const CartContext = createContext<CartCtx | null>(null);
const KEY = "cart:v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const subtotalCents = items.reduce((s, i) => s + i.quantity * i.price_cents, 0);
    return {
      items,
      count,
      subtotalCents,
      add: (item, qty = 1) =>
        setItems((curr) => {
          const found = curr.find((c) => c.id === item.id);
          if (found) {
            return curr.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + qty } : c));
          }
          return [...curr, { ...item, quantity: qty }];
        }),
      remove: (id) => setItems((curr) => curr.filter((c) => c.id !== id)),
      setQty: (id, qty) =>
        setItems((curr) =>
          qty <= 0
            ? curr.filter((c) => c.id !== id)
            : curr.map((c) => (c.id === id ? { ...c, quantity: qty } : c)),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
