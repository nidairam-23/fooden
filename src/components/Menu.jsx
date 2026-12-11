import { useMemo, useState } from "react";
import { FaSearch } from "react-icons/fa";
import SectionHeading from "./SectionHeading.jsx";
import MenuCard from "./MenuCard.jsx";
import { useMenu } from "../context/MenuContext.jsx";

export default function Menu() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const { items: menuItems, loading, error } = useMenu();

  // Categories come straight from menuData.js, so a new category needs no code change.
  const categories = useMemo(() => ["All", ...new Set(menuItems.map((i) => i.category))], [menuItems]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((i) => {
      const inCat = category === "All" || i.category === category;
      const inSearch = !q || `${i.name} ${i.description} ${i.category}`.toLowerCase().includes(q);
      return inCat && inSearch;
    });
  }, [menuItems, category, query]);

  return (
    <section className="section section--ivory-dark" id="menu">
      <div className="container">
        <SectionHeading title="Kebabs, biryani & more" intro="A selection based on Hotel Food Inn Kebabs' publicly listed menu. Dish photos are illustrative; prices and availability may change, so please call to confirm." />

        {loading && <p className="menu-status" role="status">Loading menu…</p>}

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

        {error && <p className="menu-status" role="status">Showing the locally saved menu. Live Supabase sync is unavailable.</p>}

        {visible.length ? (
          <div className="row g-4">
            {visible.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={item.id}><MenuCard item={item} index={index} /></div>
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
