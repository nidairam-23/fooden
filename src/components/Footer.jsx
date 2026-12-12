import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { siteConfig, navLinks } from "../data/siteConfig.js";

const SOCIALS = [
  { key: "instagram", Icon: FaInstagram, label: "Instagram" },
  { key: "facebook", Icon: FaFacebookF, label: "Facebook" },
  { key: "youtube", Icon: FaYoutube, label: "YouTube" },
];

export default function Footer() {
  const socials = SOCIALS.filter((s) => siteConfig.social[s.key]);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <div>
            <div className="brand">{siteConfig.name}</div>
            <p>{siteConfig.city}</p>
            {siteConfig.phoneDial && (
              <p><a href={`tel:+${siteConfig.phoneDial}`}>{siteConfig.phoneDisplay || `+${siteConfig.phoneDial}`}</a></p>
            )}
          </div>
          <nav aria-label="Footer">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="footer__social">
            {socials.length
              ? socials.map(({ key, Icon, label }) => <a key={key} href={siteConfig.social[key]} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>)
              : <small>Social links will appear here once added in siteConfig.js</small>}
          </div>
        </div>
        <p className="footer__copy">&copy; {new Date().getFullYear()} {siteConfig.name}. Menu availability and prices may change; please call to confirm.</p>
      </div>
    </footer>
  );
}
