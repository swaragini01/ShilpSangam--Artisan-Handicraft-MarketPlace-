import { Link, useNavigate } from "react-router-dom";
import { BadgeCheck, Heart, LayoutDashboard, LogIn, LogOut, PackagePlus, ReceiptText, ShieldCheck, ShoppingCart, UserRound, UserPlus } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore.js";

export default function ProfileDropdown({ onClose }) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const status = user?.kycStatus || "incomplete";
  const isArtisan = user?.role === "artisan";

  if (!user) {
    return (
      <div className="profile-menu">
        <Link to="/login" className="dropdown-action" onClick={onClose}>
          <LogIn size={16} /> Sign In
        </Link>
        <Link to="/register" className="dropdown-action" onClick={onClose}>
          <UserPlus size={16} /> Create an Account
        </Link>
      </div>
    );
  }

  return (
    <div className="profile-menu w-80">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/20 text-gold">
          {user?.name?.slice(0, 1) || "A"}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-smoke">{user?.email}</p>
        </div>
      </div>
      <div className="my-4 rounded-2xl border border-gold/20 bg-gold/10 p-3 text-xs text-sand">
        <div className="mb-1 flex items-center gap-2 text-stone-100">
          <BadgeCheck size={15} />
          KYC Status
        </div>
        <span className={`status-pill ${status === "approved" ? "status-approved" : status === "pending" ? "status-pending" : ""}`}>
          {!isArtisan ? "Buyer Account" : status === "approved" ? "Verified Artisan" : status === "pending" ? "KYC Under Verification" : "KYC Incomplete"}
        </span>
      </div>
      <div className="grid gap-2">
        {!isArtisan ? (
          <>
            <Link to="/profile" className="dropdown-action" onClick={onClose}><UserRound size={16} /> Profile</Link>
            <Link to="/wishlist" className="dropdown-action" onClick={onClose}><Heart size={16} /> Wishlist</Link>
            <Link to="/orders" className="dropdown-action" onClick={onClose}><ReceiptText size={16} /> Orders</Link>
            <Link to="/cart" className="dropdown-action" onClick={onClose}><ShoppingCart size={16} /> Cart</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="dropdown-action" onClick={onClose}><LayoutDashboard size={16} /> Dashboard</Link>
            <Link to="/profile" className="dropdown-action" onClick={onClose}><BadgeCheck size={16} /> Artisan Profile</Link>
            <Link to="/kyc" className="dropdown-action" onClick={onClose}><ShieldCheck size={16} /> KYC Details</Link>
            <Link to="/create-listing" className="dropdown-action" onClick={onClose}><PackagePlus size={16} /> Add Product</Link>
          </>
        )}
        <button
          className="dropdown-action text-left"
          onClick={() => {
            logout();
            onClose();
            navigate("/");
          }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
