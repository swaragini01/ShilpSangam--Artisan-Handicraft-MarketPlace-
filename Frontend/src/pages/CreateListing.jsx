import { Navigate } from "react-router-dom";
import { useState } from "react";
import { artForms } from "../data/artisanData.js";
import { useAuthStore } from "../store/useAuthStore.js";

export default function CreateListing() {
  const user = useAuthStore((state) => state.user);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ title: "", artForm: artForms[0].name, price: "", stock: "", description: "" });

  if (user?.role !== "artisan") {
    return <Navigate to="/dashboard" replace />;
  }

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const listings = JSON.parse(localStorage.getItem("artisan_listings") || "[]");
    localStorage.setItem("artisan_listings", JSON.stringify([{ ...form, owner: user.email, createdAt: new Date().toISOString() }, ...listings]));
    setMessage("Product listing saved successfully.");
    setForm({ title: "", artForm: artForms[0].name, price: "", stock: "", description: "" });
  }

  return (
    <section className="section">
      <div className="section-heading text-left">
        <span className="eyebrow">Create Listing</span>
        <h1>Add a handmade product</h1>
        <p>Only artisan accounts can create listings. Add the product name, art form, price, stock, and description.</p>
      </div>
      <form className="dashboard-panel form-grid" onSubmit={submit}>
        <label>Product Name<input required value={form.title} onChange={(event) => update("title", event.target.value)} /></label>
        <label>Art Form<select value={form.artForm} onChange={(event) => update("artForm", event.target.value)}>{artForms.map((art) => <option key={art.id}>{art.name}</option>)}</select></label>
        <label>Price<input required type="number" min="1" value={form.price} onChange={(event) => update("price", event.target.value)} /></label>
        <label>Stock<input required type="number" min="1" value={form.stock} onChange={(event) => update("stock", event.target.value)} /></label>
        <label className="md:col-span-2">Description<textarea required value={form.description} onChange={(event) => update("description", event.target.value)} /></label>
        <div className="md:col-span-2">
          <button className="primary-button">Save Listing</button>
          {message && <p className="mt-3 text-sm font-semibold text-terracotta">{message}</p>}
        </div>
      </form>
    </section>
  );
}
