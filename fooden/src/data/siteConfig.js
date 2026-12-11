// ============================================================
// SITE CONFIG: the ONE file for business details.
// Empty strings ("") mean "not verified yet". Sections that need
// a value will show a neutral placeholder instead of fake data.
// ============================================================
export const siteConfig = {
  name: "Fooden",
  city: "Tumkur, Karnataka, India",
  tagline: "A table worth coming back to",
  heroText:
    "Fresh plates, warm service and a dining room made for long conversations. Replace this line with Fooden's own story.",

  // Contact details (fill in once the owner confirms them)
  phoneDisplay: "", // e.g. "+91 98765 43210"
  phoneDial: "", // digits only with country code, e.g. "919876543210"
  whatsappNumber: "", // digits only with country code. Leave empty to let the visitor pick a contact.
  email: "",
  address: "84R2+3M3, SH 33, Ward No. 18, Tumkur, Tumakuru, Karnataka 572101", // from the owner's Google Maps link
  hours: [
    // { days: "Mon to Sun", time: "11:00 AM to 11:00 PM" }
  ],

  // Google Maps embed. Replace with the restaurant's exact name + address once known.
  mapQuery: "84R2+3M3, SH 33, Ward No. 18, Tumkur, Karnataka 572101",

  // Social links. Leave "" to hide an icon.
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },

  // Reservation settings
  maxGuests: 20,
  reservationTimes: ["12:00", "13:00", "14:00", "19:00", "20:00", "21:00", "22:00"],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Reserve", href: "#reserve" },
  { label: "Contact", href: "#contact" },
];
