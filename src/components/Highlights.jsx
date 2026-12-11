import { highlights } from "../data/content.js";
import { ICONS } from "./icons.js";

export default function Highlights() {
  return (
    <section className="section section--green">
      <div className="container">
        <div className="experience-heading">
          <p className="eyebrow">MADE FOR THE TABLE</p>
          <h2>At Hotel Food Inn</h2>
          <p>Replace these sample highlights with the restaurant's confirmed specialties and services.</p>
        </div>
        <div className="row g-4">
          {highlights.map((h) => {
            const Icon = ICONS[h.icon];
            return (
              <div className="col-sm-6 col-lg-3" key={h.title}>
                <div className="highlight">
                  {Icon && <Icon className="highlight__icon" aria-hidden="true" />}
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
