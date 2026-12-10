import { whyChooseUs } from "../data/content.js";
import { ICONS } from "./icons.js";
import SectionHeading from "./SectionHeading.jsx";

export default function WhyUs() {
  return (
    <section className="section" id="why">
      <div className="container">
        <SectionHeading title="Why choose Hotel Food Inn" />
        <div className="row g-4">
          {whyChooseUs.map((w) => {
            const Icon = ICONS[w.icon];
            return (
              <div className="col-md-6 col-lg-3" key={w.title}>
                <div className="why">
                  {Icon && <Icon className="why__icon" aria-hidden="true" />}
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
