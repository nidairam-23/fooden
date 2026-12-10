import { siteConfig } from "../data/siteConfig.js";

// Uses Google's free embed URL. No API key needed.
export default function MapSection() {
  const q = encodeURIComponent(siteConfig.mapQuery);
  return (
    <section className="map" aria-label="Location map">
      <iframe title={`${siteConfig.name} location`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </section>
  );
}
