import { ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "../store/useCartStore.js";
import { useWishlistStore } from "../store/useWishlistStore.js";

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Wishlist</span>
        <h1>Saved handmade products</h1>
        <p>Products you save with the heart icon appear here for quick buying later.</p>
      </div>
      {items.length === 0 ? (
        <div className="dashboard-panel">Your wishlist is empty. Use the heart icon on product cards to save items.</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article className="product-card" key={item.id}>
              <div className="product-media">
                <img src={item.image} alt={item.title} onError={(event) => { event.currentTarget.src = item.fallbackImage || "/logo.jpeg"; }} />
                {item.stock <= 0 && <span className="sold-out-badge">Sold Out</span>}
              </div>
              <div className="product-body">
                <div className="product-title-row"><h3>{item.title}</h3><span>{item.category}</span></div>
                <p className="product-price">Rs. {item.price.toLocaleString("en-IN")}</p>
                <p className={`stock-line ${item.stock <= 0 ? "stock-empty" : ""}`}>{item.stock <= 0 ? "Out of stock" : `${item.stock} in stock`}</p>
                <div className="wishlist-actions">
                  <button disabled={item.stock <= 0} onClick={() => addItem(item)}><ShoppingBag size={16} /> {item.stock <= 0 ? "Sold Out" : "Cart"}</button>
                  <button onClick={() => removeItem(item.id)}><Trash2 size={16} /> Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
