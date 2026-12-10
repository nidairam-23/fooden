import { siteConfig } from "../data/siteConfig.js";

// Put the hero photo in src/assets/images/ and set its file name below.
import ImageSlot from "./ImageSlot.jsx";
const HERO_IMAGE = "hero-chicken-curry.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__place">NON-VEG DINING <span aria-hidden="true">·</span> {siteConfig.city}</p>
          <h1>{siteConfig.name}</h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__text">{siteConfig.heroText}</p>
          <div className="hero__actions">
            <a href="#menu" className="btn btn-gold btn-lg">Explore the menu</a>
            <a href="#reserve" className="btn btn-outline-ivory btn-lg">Send an enquiry</a>
          </div>
          <div className="hero__details" aria-label="Restaurant details">
            <span>Hotel restaurant</span><span>Tumkur, Karnataka</span><span>Table enquiries</span>
          </div>
        </div>
        <div className="hero__visual" aria-hidden={HERO_IMAGE ? undefined : true}>
          <ImageSlot file={HERO_IMAGE} alt="Illustrative Indian chicken curry photography" label="Illustrative chicken curry photo" loading="eager" />
          <span className="hero__image-note">Illustrative food photography</span>
        </div>
      </div>
    </section>
  );
}
