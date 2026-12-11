import { useCallback, useEffect, useState } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { galleryItems } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import ImageSlot from "./ImageSlot.jsx";

export default function Gallery() {
  const [active, setActive] = useState(null); // index of open photo, or null
  const n = galleryItems.length;

  const step = useCallback((d) => setActive((a) => (a === null ? a : (a + d + n) % n)), [n]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active, step]);

  return (
    <section className="section section--green" id="gallery">
      <div className="container">
        <SectionHeading title="Gallery" intro="Illustrative stock photography. Replace these with Hotel Food Inn's own photos before launch. Tap a photo to view it larger." />
        <div className="gallery">
          {galleryItems.map((g, i) => (
            <button key={g.id} className="gallery__tile" onClick={() => setActive(i)} aria-label={`Open ${g.caption}`}>
              <ImageSlot file={g.image} alt={g.caption} label={g.caption} />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryItems[active].caption} onClick={() => setActive(null)}>
          <button className="lightbox__btn lightbox__close" onClick={() => setActive(null)} aria-label="Close"><FaTimes /></button>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><FaChevronLeft /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <ImageSlot file={galleryItems[active].image} alt={galleryItems[active].caption} label={galleryItems[active].caption} className="lightbox__img" />
            <figcaption>{galleryItems[active].caption} ({active + 1} of {n})</figcaption>
          </figure>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><FaChevronRight /></button>
        </div>
      )}
    </section>
  );
}
