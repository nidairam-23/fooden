import { siteConfig } from "../data/siteConfig.js";

// Builds a WhatsApp link. With no number configured, WhatsApp lets the visitor choose a contact.
export function whatsappLink(message = "") {
  const text = encodeURIComponent(message);
  const number = siteConfig.whatsappNumber;
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}
