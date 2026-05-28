import { Link, useNavigate } from "react-router-dom";
import { BarChart3, Heart, LayoutDashboard, LogOut, PackagePlus, ReceiptText, ShoppingCart, ShieldCheck, UserRound } from "lucide-react";
import DashboardCards from "../components/DashboardCards.jsx";
import { useAuthStore } from "../store/useAuthStore.js";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const status = user?.kycStatus || "incomplete";
  const isArtisan = user?.role === "artisan";
  const navItems = [
    ["Dashboard", LayoutDashboard, "/dashboard", true],
    ["Orders", ReceiptText, "/profile", true],
    ["Wishlist", Heart, "/wishlist", true],
    ["Cart", ShoppingCart, "/cart", true],
    ["Profile", UserRound, "/profile", true],
    ["KYC Status", ShieldCheck, "/kyc", isArtisan],
    ["Add Product", PackagePlus, "/create-listing", isArtisan],
    ["Sales Analytics", BarChart3, "/profile", isArtisan]
  ];

  return (
    <section className="section">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="dashboard-sidebar">
          <img src="/logo.jpeg" alt="ShilpSangam logo" className="h-16 w-16 rounded-full object-cover" />
          <h2>ShilpSangam</h2>
          <div className="mt-5 grid gap-2">
            {navItems.filter(([, , , visible]) => visible).map(([label, Icon, to]) => (
              <button key={label} onClick={() => navigate(to)}><Icon size={16} /> {label}</button>
            ))}
            <button onClick={() => { logout(); navigate("/"); }}><LogOut size={16} /> Logout</button>
          </div>
        </aside>
        <div>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Dashboard</span>
              <h1 className="mt-3 font-display text-3xl font-semibold text-brown">Welcome, {user?.name}</h1>
              <p className="mt-2 text-sm text-smoke">Manage KYC, listings, orders, saved products, and artisan profile activity.</p>
            </div>
            {isArtisan && <Link to="/kyc" className="secondary-button">{status === "approved" ? "Update Profile" : "Complete KYC"}</Link>}
          </div>
          {isArtisan && status !== "approved" && (
            <div className="mb-6 rounded-3xl border border-terracotta/25 bg-terracotta/10 p-5">
              <h2 className="font-semibold text-terracotta">{status === "pending" ? "KYC Under Verification" : "Complete KYC to become a verified artisan"}</h2>
              <p className="mt-2 text-sm text-smoke">Verified artisans can create listings, publish craft stories, and receive buyer trust signals.</p>
            </div>
          )}
          {!isArtisan && (
            <div className="mb-6 rounded-3xl border border-olive/25 bg-olive/10 p-5">
              <h2 className="font-semibold text-olive">Buyer account ready</h2>
              <p className="mt-2 text-sm text-smoke">KYC is not required for users. You can browse art forms, wishlist products, place orders, and manage your profile.</p>
            </div>
          )}
          <DashboardCards status={status} />
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="dashboard-panel">
              <h2>Orders</h2>
              <p>2 orders awaiting packaging, 4 delivered this month, and one payment pending Razorpay verification.</p>
            </div>
            <div className="dashboard-panel">
              <h2>Story Profile</h2>
              <p>Add documentary-style craft history, village background, portfolio images, and years of experience.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
