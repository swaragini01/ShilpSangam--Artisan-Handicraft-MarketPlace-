import { create } from "zustand";

const savedWishlist = JSON.parse(localStorage.getItem("artisan_wishlist") || "[]");

export const useWishlistStore = create((set, get) => ({
  items: savedWishlist,
  isWishlisted: (id) => get().items.some((item) => item.id === id),
  toggleItem: (product) => set((state) => {
    const exists = state.items.some((item) => item.id === product.id);
    const items = exists
      ? state.items.filter((item) => item.id !== product.id)
      : [{ ...product, qty: undefined }, ...state.items];
    localStorage.setItem("artisan_wishlist", JSON.stringify(items));
    return { items };
  }),
  removeItem: (id) => set((state) => {
    const items = state.items.filter((item) => item.id !== id);
    localStorage.setItem("artisan_wishlist", JSON.stringify(items));
    return { items };
  }),
  clear: () => {
    localStorage.setItem("artisan_wishlist", "[]");
    set({ items: [] });
  }
}));
