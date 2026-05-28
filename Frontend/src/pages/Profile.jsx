import { Edit3, Share2 } from "lucide-react";
import { products, stories } from "../data/artisanData.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useWishlistStore } from "../store/useWishlistStore.js";

export default function Profile() {
  const user = useAuthStore((state) => state.user);
  const wishlist = useWishlistStore((state) => state.items);
  const approved = user?.kycStatus === "approved";
  const isArtisan = user?.role === "artisan";
  const kycDetails = user?.kycDetails || {};
  const artisanProducts = products.filter((item) => item.artisan === "Lakshmi Jha").slice(0, 4);
  const artisanStories = stories.slice(0, 2);

  function share(text) {
    if (navigator.share) {
      navigator.share({ title: "ShilpSangam", text, url: window.location.href });
      return;
    }
    navigator.clipboard?.writeText(`${text} ${window.location.href}`);
    alert("Share link copied.");
  }

  return (
    <section className="section">
      <div className="profile-hero">
        <div className="grid h-24 w-24 place-items-center rounded-[2rem] bg-gold text-3xl font-semibold text-ink">{user?.name?.[0] || "A"}</div>
        <div>
          <span className="eyebrow">Profile</span>
          <h1 className="mt-2 text-3xl font-semibold">{user?.name}</h1>
          <p className="mt-1 text-sm text-smoke">{user?.email}</p>
          <span className={`status-pill mt-4 ${approved ? "status-approved" : isArtisan ? "status-pending" : ""}`}>
            {isArtisan ? (approved ? "Verified Artisan" : "KYC Under Verification") : "Buyer Account"}
          </span>
        </div>
        <button className="secondary-button md:ml-auto"><Edit3 size={16} /> Edit Profile</button>
      </div>
      {isArtisan ? (
        <>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="dashboard-panel">
              <h2>Shared Details</h2>
              <p>Shop: {kycDetails.shopName || `${user?.name || "Artisan"} Studio`}</p>
              <p>Email: {user?.email}</p>
              <p>KYC: {approved ? "Approved" : user?.kycStatus === "pending" ? "Pending verification" : "Incomplete"}</p>
              <p>Craft: {kycDetails.category || "Not provided"}</p>
              <p>Location: {[kycDetails.city, kycDetails.state].filter(Boolean).join(", ") || "Not provided"}</p>
              <p>Profile includes craft story, uploaded products, portfolio images, and buyer-visible trust signals.</p>
            </div>
            <div className="dashboard-panel">
              <h2>Uploaded Products</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {artisanProducts.map((item) => (
                  <div className="profile-mini-card" key={item.id}>
                    <img src={item.image} alt={item.title} onError={(event) => { event.currentTarget.src = item.fallbackImage || "/logo.jpeg"; }} />
                    <div><b>{item.title}</b><span>Rs. {item.price.toLocaleString("en-IN")}</span></div>
                    <button onClick={() => share(`See ${item.title} on ShilpSangam`)}><Share2 size={15} /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 dashboard-panel">
            <h2>Stories Shared</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {artisanStories.map((story) => (
                <article className="profile-story-card" key={story.title}>
                  <h3>{story.title}</h3>
                  <p>{story.preview}</p>
                  <button className="secondary-button" onClick={() => share(`Read ${story.title} on ShilpSangam`)}><Share2 size={15} /> Share Story</button>
                </article>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="dashboard-panel"><h2>Username</h2><p>{user?.name}</p></div>
          <div className="dashboard-panel"><h2>Email</h2><p>{user?.email}</p></div>
          <div className="dashboard-panel"><h2>Orders</h2><p>2 demo orders • 1 ready for checkout</p></div>
          <div className="dashboard-panel lg:col-span-3">
            <h2>Wishlist</h2>
            <p>{wishlist.length ? wishlist.map((item) => item.title).join(", ") : "No saved products yet."}</p>
          </div>
        </div>
      )}
    </section>
  );
}
