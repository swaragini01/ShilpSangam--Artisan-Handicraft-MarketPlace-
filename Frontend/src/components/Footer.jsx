import { ArrowRight, Facebook, Instagram, Mail, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="contact" className="footer-shell">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="footer-card">
          <div>
            <div className="footer-brand">
              <img src="/logo.jpeg" alt="ShilpSangam logo" />
              <span><b>ShilpSangam</b><small>Tradition. Culture. Craftsmanship.</small></span>
            </div>
            <p>Connecting artisans to the world. One craft, one story, one heart at a time.</p>
            <div className="footer-socials">
              <Facebook size={16} /><Instagram size={16} /><Youtube size={16} /><Mail size={16} />
            </div>
          </div>
          <div>
            <h3>Shop</h3>
            <Link to="/arts">All Arts</Link>
            <Link to="/arts">All Products</Link>
            <Link to="/arts?q=new">New Arrivals</Link>
            <Link to="/arts?q=painting">Best Sellers</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>
          <div>
            <h3>Company</h3>
            <Link to="/about">About Us</Link>
            <Link to="/about">Our Mission</Link>
            <Link to="/stories">Artisan Stories</Link>
            <Link to="/artisans">Artisans</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div>
            <h3>Help</h3>
            <Link to="/contact">FAQs</Link>
            <Link to="/contact">Shipping</Link>
            <Link to="/contact">Returns</Link>
            <Link to="/about">Terms & Conditions</Link>
            <Link to="/about">Privacy Policy</Link>
          </div>
          <div>
            <h3>Newsletter</h3>
            <p>Subscribe to get updates and offers.</p>
            <label className="newsletter-box">
              <input placeholder="Enter your email" />
              <button aria-label="Subscribe"><ArrowRight size={15} /></button>
            </label>
          </div>
          <small className="footer-copy">© 2024 ShilpSangam. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
