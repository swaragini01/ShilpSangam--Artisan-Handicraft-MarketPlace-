const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("artisan_token");
  const headers = {
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || "Request failed");
  }
  return data;
}

export const marketplaceApi = {
  products: () => apiRequest("/products/products"),
  categories: () => apiRequest("/categories"),
  stories: () => apiRequest("/stories"),
  artisans: () => apiRequest("/artisans/all-artisans"),
  kycProfile: () => apiRequest("/artisans/profile"),
  submitKyc: (formData) => apiRequest("/artisans/apply-kyc", { method: "POST", body: formData }),
  createOrder: (products, deliveryAddress) => apiRequest("/orders/create-order", {
    method: "POST",
    body: JSON.stringify({ products, deliveryAddress })
  }),
  createPayment: (payload) => apiRequest("/payments/create-razorpay-order", {
    method: "POST",
    body: JSON.stringify(payload)
  })
};
