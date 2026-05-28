import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useCartStore } from "../store/useCartStore.js";
import { useWishlistStore } from "../store/useWishlistStore.js";

export default function ProductCard({ product, feature }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const wishlisted = useWishlistStore((state) => state.isWishlisted(product.id));
  const fallback = product.fallbackImage || "/logo.jpeg";
  const soldOut = product.stock <= 0;

  return (
    <motion.article whileHover={{ y: -4 }} className={feature ? "artisan-feature-card" : "product-card"}>
      <div className="product-media">
        <img src={product.image} alt={product.title} onError={(event) => { event.currentTarget.src = fallback; }} />
        {soldOut && <span className="sold-out-badge">Sold Out</span>}
        <button
          className={`wishlist-button ${wishlisted ? "wishlist-button-active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={`${wishlisted ? "Remove" : "Add"} ${product.title} ${wishlisted ? "from" : "to"} wishlist`}
        >
          <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>
      {feature && (
        <div className="artisan-photo">
          <img src={product.fallbackImage || product.image} alt={`${product.artisan} creating ${product.category}`} />
        </div>
      )}
      <div className="product-body">
        {feature && <p className="product-kicker">1. {product.category}</p>}
        <div className="product-title-row">
          <h3>{product.title}</h3>
          <span><Star size={13} fill="currentColor" /> {product.rating}</span>
        </div>
        {feature ? (
          <>
            <p className="product-artisan">{product.artisan}</p>
            <p className="product-story">{product.story}</p>
            <div className="artisan-stats">
              <b>{product.location?.split(",")[0] || product.region}</b>
              <b>{product.price.toLocaleString("en-IN")} INR</b>
              <b>{product.rating} Rating</b>
            </div>
          </>
        ) : (
          <>
            <p className="product-price">Rs. {product.price.toLocaleString("en-IN")}</p>
            <p className={`stock-line ${soldOut ? "stock-empty" : ""}`}>{soldOut ? "Out of stock" : `${product.stock} in stock`}</p>
          </>
        )}
        <button className={feature ? "primary-button product-action" : "add-cart-button"} disabled={soldOut} onClick={() => addItem(product)} aria-label={`Add ${product.title} to cart`}>
          {soldOut ? "Sold Out" : feature ? "Add to Cart" : <ShoppingBag size={16} />}
        </button>
      </div>
    </motion.article>
  );
}
