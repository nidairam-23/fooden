import { whatsappLink } from "../utils/whatsapp.js";
import { siteConfig } from "../data/siteConfig.js";
import ImageSlot from "./ImageSlot.jsx";

export default function MenuCard({ item, index = 0 }) {
  const price = item.price == null ? "Ask us" : `₹${item.price}`;
  const link = whatsappLink(`Hi ${siteConfig.name}, I'd like to enquire about: ${item.name}.`);
  const tilt = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };
  return (
    <article className={`dish dish--arrive ${item.image ? "" : "dish--text-only"}`} style={{ "--dish-delay": `${Math.min(index, 9) * 55}ms` }} onPointerMove={tilt} onPointerLeave={resetTilt}>
      {item.image && <div className="dish__photo"><ImageSlot file={item.image} alt={item.name} label="Dish photo" className="dish__img" /><span>Illustrative photo</span></div>}
      <div className="dish__body">
        <div className="dish__top">
          <h3>
            <span className={`veg-dot ${item.veg ? "veg" : "nonveg"}`} title={item.veg ? "Vegetarian" : "Non-vegetarian"} />
            {item.name}
          </h3>
          <span className="dish__price">{price}</span>
        </div>
        <p>{item.description}</p>
        <div className="dish__foot">
          <span className="dish__cat">{item.category}{item.sample ? " (sample)" : ""}</span>
          <a href={link} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
        </div>
      </div>
    </article>
  );
}
