import { BadgeCheck, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">About Us</span>
        <h1>ShilpSangam brings Indian handmade art closer to people who value it</h1>
        <p>We built this marketplace for artisans who deserve a clean digital presence and buyers who want authentic, story-rich craft instead of mass-produced decor.</p>
      </div>
      <div className="info-grid">
        <article><Sparkles size={24} /><h3>Curated Art Forms</h3><p>Explore painting, textile, pottery, metal, toy, and tribal traditions from different regions of India.</p></article>
        <article><BadgeCheck size={24} /><h3>Verified Artisans</h3><p>Artisan onboarding includes profile details, KYC review, portfolio information, and craft background.</p></article>
        <article><ShieldCheck size={24} /><h3>Trust First</h3><p>Secure checkout, clear product details, wishlist support, and visible maker information help buyers choose with confidence.</p></article>
        <article><HeartHandshake size={24} /><h3>Fair Visibility</h3><p>The platform gives rural and independent makers space to share products, stories, experience, and local identity.</p></article>
      </div>
      <div className="dashboard-panel mt-8">
        <h2>Our Mission</h2>
        <p>ShilpSangam supports Indian artisans by combining product discovery with cultural storytelling. Every art form page explains the tradition, every artisan profile shows the person behind the work, and every listing is designed to help handmade products feel valued.</p>
      </div>
    </section>
  );
}
