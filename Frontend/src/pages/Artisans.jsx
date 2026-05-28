import { BadgeCheck, MapPin, Star } from "lucide-react";
import { artForms } from "../data/artisanData.js";

export default function Artisans() {
  const artisans = artForms.slice(0, 15).map((form, index) => ({
    ...form,
    sold: 180 + index * 37,
    rating: (4.6 + (index % 4) * 0.1).toFixed(1)
  }));

  return (
    <section className="section artisan-directory">
      <div className="section-heading">
        <span className="eyebrow">Verified Artisan Profiles</span>
        <h1>Meet the hands that create heritage</h1>
        <p>Discover KYC verified artisans, their specialized art form, experience, products sold, and customer rating.</p>
      </div>
      <div className="artisan-directory-grid">
        {artisans.map((artisan) => (
          <article key={artisan.id} className="artisan-profile-card">
            <img src={artisan.artisanImage} alt={artisan.artisan} onError={(event) => { event.currentTarget.src = artisan.fallbackImage; }} />
            <div>
              <span className="verified-badge"><BadgeCheck size={14} /> KYC Verified</span>
              <h2>{artisan.artisan}</h2>
              <p className="artisan-location"><MapPin size={14} /> {artisan.village}</p>
              <dl>
                <div><dt>Specialized Art</dt><dd>{artisan.name}</dd></div>
                <div><dt>Experience</dt><dd>{artisan.experience}</dd></div>
                <div><dt>Products Sold</dt><dd>{artisan.sold}+</dd></div>
                <div><dt>Rating</dt><dd><Star size={13} fill="currentColor" /> {artisan.rating}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
