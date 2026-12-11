import { testimonials } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="section section--ivory-dark" id="reviews">
      <div className="container">
        <SectionHeading title="What guests say" intro="Sample content. Real reviews will replace these once collected with permission." />
        <div className="row g-4">
          {testimonials.map((t) => (
            <div className="col-md-4" key={t.id}>
              <figure className="quote">
                <blockquote>{t.text}</blockquote>
                <figcaption>{t.name} <span className="badge-sample">{t.detail}</span></figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
