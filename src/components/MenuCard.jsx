import { whatsappLink } from "../utils/whatsapp.js";
import { siteConfig } from "../data/siteConfig.js";
import ImageSlot from "./ImageSlot.jsx";

export default function MenuCard({ item }) {
  const price = item.price == null ? "Ask us" : `₹${item.price}`;
  const link = whatsappLink(`Hi ${siteConfig.name}, I'd like to enquire about: ${item.name}.`);
  return (
    <article className="dish">
      <ImageSlot file={item.image} alt={item.name} label="Dish photo" className="dish__img" />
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
