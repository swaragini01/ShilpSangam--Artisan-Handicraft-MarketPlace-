import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { artForms, products } from "../data/artisanData.js";

const regionFilters = ["All Regions", "North India", "South India", "East India", "West India", "Central India"];
const typeFilters = ["Paintings", "Textile & Embroidery", "Pottery & Ceramics", "Metal Craft", "Wooden Craft", "Tribal Art", "Others"];

function matchesRegion(form, region) {
  if (!form) return false;
  if (region === "All Regions") return true;
  const map = {
    "North India": ["Bihar", "Rajasthan", "Uttar Pradesh", "Lucknow", "Kashmir", "Ladakh", "Uttarakhand"],
    "South India": ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Telangana"],
    "East India": ["Odisha", "West Bengal", "Bengal"],
    "West India": ["Gujarat", "Maharashtra", "Rajasthan"],
    "Central India": ["Madhya Pradesh", "Chhattisgarh"]
  };
  return map[region].some((item) => form.region.includes(item));
}

function matchesType(form, type) {
  if (!form) return false;
  if (!type) return true;
  if (type === "Paintings") return form.category.includes("Painting") || form.category.includes("Ritual");
  if (type === "Textile & Embroidery") return ["Textile", "Embroidery", "Textile Art"].includes(form.category);
  if (type === "Pottery & Ceramics") return form.category.includes("Pottery") || form.category.includes("Clay");
  if (type === "Metal Craft") return form.category.includes("Metal") || form.category.includes("Jewelry");
  if (type === "Wooden Craft") return form.category.includes("Toys");
  if (type === "Tribal Art") return form.category.includes("Tribal");
  return true;
}

export default function ExploreArts() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [region, setRegion] = useState("All Regions");
  const [type, setType] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => artForms.filter((form) => {
    const text = `${form.name} ${form.region} ${form.category}`.toLowerCase();
    return text.includes(query.toLowerCase()) && matchesRegion(form, region) && matchesType(form, type);
  }), [query, region, type]);

  const visible = showAll ? filtered : filtered.slice(0, 15);
  const productResults = useMemo(() => products.filter((product) => {
    const text = `${product.title} ${product.category} ${product.artisan} ${product.region}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase()))
      && (region === "All Regions" || matchesRegion(artForms.find((form) => form.id === product.artFormId), region))
      && (!type || matchesType(artForms.find((form) => form.id === product.artFormId), type));
  }).slice(0, 12), [query, region, type]);

  return (
    <section className="catalog-page">
      <aside className="catalog-filter">
        <label className="catalog-search">
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Art Forms" />
        </label>
        <h3>Filter by Region</h3>
        {regionFilters.map((item) => (
          <label className="radio-row" key={item}>
            <input type="radio" checked={region === item} onChange={() => setRegion(item)} />
            <span>{item}</span>
          </label>
        ))}
        <h3>Filter by Type</h3>
        {typeFilters.map((item) => (
          <label className="radio-row" key={item}>
            <input type="radio" checked={type === item} onChange={() => setType(item)} />
            <span>{item}</span>
          </label>
        ))}
        <button className="reset-button" onClick={() => { setQuery(""); setRegion("All Regions"); setType(""); }}>Reset Filters</button>
      </aside>

      <div className="catalog-main">
        <div className="ornate-heading compact">
          <h1>Explore 30+ Indian Art Forms</h1>
          <span />
        </div>
        <div className="catalog-grid">
          {visible.map((form) => (
            <Link to={`/art/${form.id}`} className="catalog-card" key={form.id}>
              <img src={form.image} alt={form.name} onError={(event) => { event.currentTarget.src = form.fallbackImage; }} />
              <div>
                <h2>{form.name}</h2>
                <p>{form.region}</p>
              </div>
            </Link>
          ))}
        </div>
        {!showAll && filtered.length > 15 && <button className="primary-button catalog-more" onClick={() => setShowAll(true)}>View More Art Forms</button>}
        <section className="mt-12">
          <div className="ornate-heading compact">
            <h2>Products Matching Name or Art Form</h2>
            <span />
          </div>
          {productResults.length === 0 ? (
            <div className="dashboard-panel mt-5">No products found. Try another product name or art form.</div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {productResults.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
