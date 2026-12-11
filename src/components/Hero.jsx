import { siteConfig } from "../data/siteConfig.js";

import ImageSlot from "./ImageSlot.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__place">TUMKUR <span aria-hidden="true">&middot;</span> KEBABS, BIRYANI &amp; MANDI</p>
          <h1>{siteConfig.name}</h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__text">{siteConfig.heroText}</p>
          <div className="hero__actions">
            <a href="#menu" className="btn btn-gold btn-lg">Explore the menu</a>
            <a href="#reserve" className="btn btn-outline-ivory btn-lg">Send an enquiry</a>
          </div>
          <div className="hero__details" aria-label="Restaurant details">
            <span>Near SIT College</span><span>Kebabs, biryani & mandi</span><span>Daily, 10 AM to 11 PM</span>
          </div>
        </div>
        <div className="hero__visual hero__visual--collage">
          <div className="hero__photo hero__photo--main"><ImageSlot file="pexels-chicken-mandi.jpg" alt="Chicken mandi platter" label="Chicken mandi photo" loading="eager" /></div>
          <div className="hero__photo hero__photo--kebab"><ImageSlot file="pexels-chicken-tikka.jpg" alt="Grilled chicken tikka" label="Chicken tikka photo" /></div>
          <div className="hero__photo hero__photo--biryani"><ImageSlot file="pexels-mutton-biryani.jpg" alt="Mutton biryani" label="Mutton biryani photo" /></div>
          <span className="hero__collage-note">Flame grilled / made to share</span>
        </div>
      </div>
    </section>
  );
}
