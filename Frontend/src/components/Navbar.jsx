import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, X, UserRound } from "lucide-react";
import { useState } from "react";
import ProfileDropdown from "./ProfileDropdown.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useCartStore } from "../store/useCartStore.js";
import { useWishlistStore } from "../store/useWishlistStore.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const user = useAuthStore((state) => state.user);
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.qty, 0));
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const navigate = useNavigate();
  const links = [
    { label: "Home", to: "/" },
    { label: "Explore Arts", to: "/arts" },
    { label: "Artisans", to: "/artisans" },
    { label: "Stories", to: "/stories" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" }
  ];

  function submitSearch(event) {
    event.preventDefault();
    navigate(search.trim() ? `/arts?q=${encodeURIComponent(search.trim())}` : "/arts");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="ShilpSangam logo" className="h-14 w-14 rounded-full border border-terracotta/30 object-cover shadow-soft" />
          <span>
            <span className="block font-display text-lg font-semibold text-brown">ShilpSangam</span>
            <span className="block text-[11px] text-smoke">Tradition. Culture. Craftsmanship.</span>
          </span>
        </Link>

        <form onSubmit={submitSearch} className="navbar-search hidden md:flex">
          <Search size={16} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search Madhubani, toys, pottery..." />
        </form>

        <div className="hidden items-center justify-end gap-2 md:flex">
          <button className="icon-button relative" onClick={() => navigate(user ? "/wishlist" : "/login")} aria-label="Wishlist">
            <Heart size={18} />
            {wishlistCount > 0 && <span className="cart-dot">{wishlistCount}</span>}
          </button>
          <button className="icon-button relative" onClick={() => navigate("/cart")} aria-label="Open cart">
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="cart-dot">{cartCount}</span>}
          </button>
          <div className="relative">
            <button className="icon-button" onClick={() => setProfileOpen((value) => !value)} aria-label="Profile menu">
              <UserRound size={18} />
            </button>
            {profileOpen && <ProfileDropdown onClose={() => setProfileOpen(false)} />}
          </div>
        </div>

        <button className="icon-button justify-self-end md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open navigation">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div className="nav-menu-row hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-4 sm:px-6 lg:px-8">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      {open && (
        <div className="border-t border-brown/10 bg-beige px-4 py-4 md:hidden">
          <div className="grid gap-2">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="mobile-link">
                {link.label}
              </NavLink>
            ))}
            {user && <Link to="/profile" className="mobile-link" onClick={() => setOpen(false)}>Profile</Link>}
            <form onSubmit={submitSearch} className="navbar-search flex">
              <Search size={16} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search art forms" />
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
