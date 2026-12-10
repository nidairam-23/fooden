import { useMemo, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { menuItems } from "../data/menuData.js";
import SectionHeading from "./SectionHeading.jsx";
import MenuCard from "./MenuCard.jsx";

export default function Menu() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  // Categories come straight from menuData.js, so a new category needs no code change.
  const categories = useMemo(() => ["All", ...new Set(menuItems.map((i) => i.category))], []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((i) => {
      const inCat = category === "All" || i.category === category;
      const inSearch = !q || `${i.name} ${i.description} ${i.category}`.toLowerCase().includes(q);
      return inCat && inSearch;
    });
  }, [category, query]);

  return (
    <section className="section section--ivory-dark" id="menu">
      <div className="container">
        <SectionHeading title="Our menu" intro="Sample dishes and illustrative stock photos. Replace them with Hotel Food Inn's verified menu and photos before launch." />

        <div className="menu-tools">
          <div className="chips" role="group" aria-label="Menu categories">
            {categories.map((c) => (
              <button key={c} className={`chip ${c === category ? "chip--active" : ""}`} onClick={() => setCategory(c)} aria-pressed={c === category}>{c}</button>
            ))}
          </div>
          <label className="search">
            <FaSearch aria-hidden="true" />
            <input type="search" placeholder="Search dishes" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search dishes" />
          </label>
        </div>

        {visible.length ? (
          <div className="row g-4">
            {visible.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.id}><MenuCard item={item} /></div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No dishes match “{query}”{category !== "All" ? ` in ${category}` : ""}.</p>
            <button className="btn btn-gold" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
