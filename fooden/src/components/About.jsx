import { aboutContent } from "../data/content.js";
import ImageSlot from "./ImageSlot.jsx";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="row align-items-center gx-4 gy-5">
          <div className="col-lg-5">
            <ImageSlot file={aboutContent.image} alt="Inside Fooden" label="About photo" className="about__img" />
          </div>
          <div className="col-lg-7">
            <h2 className="about__title">{aboutContent.title}</h2>
            {aboutContent.paragraphs.map((p, i) => <p key={i} className="lead-copy">{p}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
