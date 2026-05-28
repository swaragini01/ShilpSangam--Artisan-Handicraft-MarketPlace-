import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Brush, Mail, MapPin, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import HeroSection from "../components/HeroSection.jsx";
import { artForms, stories } from "../data/artisanData.js";

const artisanStoryImage = "https://images.unsplash.com/photo-1640292343595-889db1c8262e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWFuJTIwYXJ0aXNhbnxlbnwwfHwwfHx8MA%3D%3D";

export default function Home() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const displayedArtForms = useMemo(() => artForms.filter((form) => {
    const haystack = `${form.name} ${form.region} ${form.category} ${form.story}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  }), [query]);

  return (
    <>
      <HeroSection />

      <section id="collections" className="section">
        <div className="section-title-row">
          <div className="ornate-heading compact">
            <h2>Explore 30+ Indian Art Forms</h2>
            <span />
          </div>
          <Link to="/arts" className="text-sm font-semibold text-terracotta">View All Arts <ArrowRight className="inline" size={15} /></Link>
        </div>

        <div className="art-grid">
          {displayedArtForms.slice(0, 10).map((form) => (
            <Link to={`/art/${form.id}`} className="art-card-premium" key={form.id}>
              <img src={form.image} alt={form.name} onError={(event) => { event.currentTarget.src = form.fallbackImage; }} />
              <div className="p-3">
                <h3>{form.name}</h3>
                <p>{form.region}</p>
              </div>
            </Link>
          ))}
        </div>

      </section>

      <section id="stories" className="artisan-story-banner">
        <div>
          <h2>Stories in the Artisan's Own Voice</h2>
          <p>{stories[0].preview}</p>
          <Link to="/stories" className="primary-button">Read Stories</Link>
        </div>
        <img src={artisanStoryImage} alt="Indian artisan sharing craft story" onError={(event) => { event.currentTarget.src = "/logo.jpeg"; }} />
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">Artisans</span>
          <h2>Handpicked makers from craft clusters across India</h2>
          <p>Every profile highlights the maker, their village, art form, experience, and verified marketplace presence.</p>
          <Link to="/artisans" className="primary-button mt-5">Explore Artisans <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section about-contact-preview">
        <article>
          <span className="eyebrow">About Us</span>
          <h2>Built to connect handmade heritage with everyday buyers</h2>
          <p>ShilpSangam helps artisans present authentic craft stories, verified profiles, and carefully listed products while buyers discover art by region, craft form, and maker.</p>
          <Link to="/about" className="secondary-button">Know More</Link>
        </article>
        <article>
          <span className="eyebrow">Contact</span>
          <h2>Questions, orders, partnerships, and artisan support</h2>
          <p><Mail size={16} /> support@shilpsangam.in</p>
          <p><MapPin size={16} /> Hyderabad, Telangana, India</p>
          <Link to="/contact" className="secondary-button">Contact Us</Link>
        </article>
      </section>

      <div className="feature-strip">
        <div><BadgeCheck size={25} /><span>Authentic & Genuine</span><small>Handpicked artisans</small></div>
        <div><ShieldCheck size={25} /><span>Secure Payments</span><small>100% safe & secure</small></div>
        <div><Truck size={25} /><span>Pan India Delivery</span><small>Bringing art to you</small></div>
        <div><Brush size={25} /><span>Support Artisans</span><small>Empowering rural India</small></div>
      </div>
    </>
  );
}
