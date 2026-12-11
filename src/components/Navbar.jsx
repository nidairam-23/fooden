import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import { siteConfig, navLinks } from "../data/siteConfig.js";
import { whatsappLink } from "../utils/whatsapp.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`site-nav ${scrolled || open ? "site-nav--solid" : ""}`}>
      <div className="container d-flex align-items-center justify-content-between">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>{siteConfig.name}</a>

        <nav className={`nav-links ${open ? "nav-links--open" : ""}`} aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="btn btn-gold nav-cta" href={whatsappLink(`Hi ${siteConfig.name}, I have an enquiry.`)} target="_blank" rel="noreferrer">
            <FaWhatsapp /> WhatsApp
          </a>
        </nav>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
