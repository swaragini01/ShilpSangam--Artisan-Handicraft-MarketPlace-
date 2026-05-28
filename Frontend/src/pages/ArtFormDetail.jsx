import { Link, Navigate, useParams } from "react-router-dom";
import { ChevronRight, MapPin, Palette, ScrollText, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";
import { getArtFormById, getProductsByArtId, getStorySections } from "../data/artisanData.js";

export default function ArtFormDetail() {
  const { id } = useParams();
  const art = getArtFormById(id);

  if (!art) return <Navigate to="/" replace />;

  const sections = getStorySections(art);
  const relatedProducts = getProductsByArtId(art.id).slice(0, 4);
  const facts = [
    ["Origin", art.village],
    ["Period", art.experience],
    ["Famous For", art.category],
    ["Used In", "Weddings, festivals, decor, gifting"]
  ];

  return (
    <>
      <section className="detail-shell">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={14} /><span>Arts</span><ChevronRight size={14} /><span>{art.name}</span>
          </div>
          <img src={art.image} alt={art.name} onError={(event) => { event.currentTarget.src = art.fallbackImage; }} className="detail-hero-image" />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              <h1 className="font-display text-4xl font-semibold text-brown sm:text-5xl">{art.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-terracotta"><MapPin size={17} /> {art.region}</p>

              <article className="story-copy">
                <h2>The Story of {art.name}</h2>
                <p>{art.story}</p>
                <p>{sections.cultural}</p>
                <p>{sections.historical}</p>
              </article>
            </div>

            <aside className="fact-panel">
              <h2>Quick Info</h2>
              {facts.map(([title, text], index) => {
                const Icon = [Sparkles, ScrollText, Palette, MapPin][index];
                return (
                  <div key={title}>
                    <Icon size={20} />
                    <span>{title}</span>
                    <p>{text}</p>
                  </div>
                );
              })}
            </aside>
          </div>
        </div>
      </section>

      <section className="section products-band">
        <div className="section-title-row">
          <div className="ornate-heading compact">
            <h2>Explore Products of {art.name}</h2>
            <span />
          </div>
          <Link to={`/arts?q=${encodeURIComponent(art.name)}`} className="text-sm font-semibold text-terracotta">
            View More
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  );
}
