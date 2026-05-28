import { create } from "zustand";

const savedUser = JSON.parse(localStorage.getItem("artisan_user") || "null");
const savedAccounts = JSON.parse(localStorage.getItem("artisan_accounts") || "[]");

function saveAccounts(accounts) {
  localStorage.setItem("artisan_accounts", JSON.stringify(accounts));
}

export const useAuthStore = create((set) => ({
  user: savedUser,
  accounts: savedAccounts,
  register: (payload) => {
    const email = payload.email.trim().toLowerCase();
    const exists = JSON.parse(localStorage.getItem("artisan_accounts") || "[]")
      .some((account) => account.email === email);

    if (exists) {
      throw new Error("Email already exists");
    }

    const account = {
      name: payload.name,
      email,
      password: payload.password,
      role: payload.role || "buyer",
      kycStatus: payload.role === "artisan" ? "incomplete" : "not-required",
      createdAt: new Date().toISOString()
    };
    const accounts = [...JSON.parse(localStorage.getItem("artisan_accounts") || "[]"), account];
    saveAccounts(accounts);
    set({ accounts });
    return account;
  },
  login: (payload) => {
    const user = {
      name: payload.name || "Aarav Sharma",
      email: payload.email?.trim().toLowerCase(),
      role: payload.role || "buyer",
      kycStatus: payload.kycStatus || (payload.role === "artisan" ? "incomplete" : "not-required"),
      avatar: payload.avatar || "",
      kycDetails: payload.kycDetails || payload.artisanProfile || null
    };
    localStorage.setItem("artisan_user", JSON.stringify(user));
    localStorage.setItem("artisan_token", payload.token || "demo-token");
    set({ user });
  },
  updateUser: (patch) => set((state) => {
    const user = { ...state.user, ...patch };
    const accounts = JSON.parse(localStorage.getItem("artisan_accounts") || "[]")
      .map((account) => (account.email === user.email ? { ...account, ...patch } : account));
    localStorage.setItem("artisan_user", JSON.stringify(user));
    saveAccounts(accounts);
    return { user, accounts };
  }),
  logout: () => {
    localStorage.removeItem("artisan_user");
    localStorage.removeItem("artisan_token");
    set({ user: null });
  }
}));
