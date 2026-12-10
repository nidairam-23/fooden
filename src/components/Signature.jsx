import { menuItems } from "../data/menuData.js";
import SectionHeading from "./SectionHeading.jsx";
import ImageSlot from "./ImageSlot.jsx";
import { whatsappLink } from "../utils/whatsapp.js";
import { siteConfig } from "../data/siteConfig.js";

// Shows every dish with signature: true in menuData.js
export default function Signature() {
  const items = menuItems.filter((i) => i.signature);
  if (!items.length) return null;
  return (
    <section className="section" id="signature">
      <div className="container">
        <SectionHeading title="Signature dishes" intro="Sample dishes for this prototype. Add Hotel Food Inn's verified signature dishes in menuData.js." />
        <div className="row g-4">
          {items.map((i) => (
            <div className="col-md-4" key={i.id}>
              <div className="sig">
                <ImageSlot file={i.image} alt={i.name} label="Dish photo" className="sig__img" />
                <h3>{i.name}</h3>
                <p>{i.description}</p>
                <a href={whatsappLink(`Hi ${siteConfig.name}, I'd like to know more about ${i.name}.`)} target="_blank" rel="noreferrer">Ask about this dish</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
