import { siteConfig } from "../data/siteConfig.js";

// The hero's memorable element is the gold arched "window" on the right.
// Put a photo in it by adding file name to HERO_IMAGE below (file lives in src/assets/images/).
import ImageSlot from "./ImageSlot.jsx";
const HERO_IMAGE = "";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__place">{siteConfig.city}</p>
          <h1>{siteConfig.name}</h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__text">{siteConfig.heroText}</p>
          <div className="hero__actions">
            <a href="#menu" className="btn btn-gold btn-lg">View the menu</a>
            <a href="#reserve" className="btn btn-outline-ivory btn-lg">Reserve a table</a>
          </div>
        </div>
        <div className="hero__arch" aria-hidden={HERO_IMAGE ? undefined : true}>
          <ImageSlot file={HERO_IMAGE} alt="Fooden dining" label="Hero photo" />
        </div>
      </div>
    </section>
  );
}
