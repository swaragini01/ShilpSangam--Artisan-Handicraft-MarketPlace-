import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem("artisan_cart") || "[]"),
  addItem: (product) => set((state) => {
    if (product.stock <= 0) return state;
    const exists = state.items.find((item) => item.id === product.id);
    const items = exists
      ? state.items.map((item) => item.id === product.id ? { ...item, qty: Math.min(item.qty + 1, item.stock || product.stock || 99) } : item)
      : [...state.items, { ...product, qty: 1 }];
    localStorage.setItem("artisan_cart", JSON.stringify(items));
    return { items };
  }),
  updateQty: (id, qty) => set((state) => {
    const items = state.items
      .map((item) => item.id === id ? { ...item, qty: Math.min(Math.max(1, qty), item.stock || 99) } : item)
      .filter((item) => item.qty > 0);
    localStorage.setItem("artisan_cart", JSON.stringify(items));
    return { items };
  }),
  removeItem: (id) => set((state) => {
    const items = state.items.filter((item) => item.id !== id);
    localStorage.setItem("artisan_cart", JSON.stringify(items));
    return { items };
  }),
  clear: () => {
    localStorage.setItem("artisan_cart", "[]");
    set({ items: [] });
  },
  total: () => get().items.reduce((sum, item) => sum + item.price * item.qty, 0)
}));
