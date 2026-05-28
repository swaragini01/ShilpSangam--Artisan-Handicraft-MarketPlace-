import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

export const marketplaceApi = {
  async getProducts(params = {}) {
    const { data } = await api.get("/products/products", { params });
    return data.products || [];
  },
  async getCategories() {
    const { data } = await api.get("/categories");
    return data.categories || data || [];
  },
  async getStories() {
    const { data } = await api.get("/stories");
    return data.stories || [];
  },
  async register(payload) {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
  async login(payload) {
    const { data } = await api.post("/auth/login", payload);
    return data;
  }
};
