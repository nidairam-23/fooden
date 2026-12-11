// ============================================================
// SITE CONFIG: the ONE file for business details.
// Empty strings ("") mean "not verified yet". Sections that need
// a value will show a neutral placeholder instead of fake data.
// ============================================================
export const siteConfig = {
  name: "Hotel Food Inn",
  city: "Tumkur, Karnataka, India",
  tagline: "Non-veg dining in Tumkur",
  heroText:
    "Explore the sample menu, browse the gallery, or send a table enquiry. Confirmed dishes, prices, and restaurant details can be added here.",

  // Contact details (fill in once the owner confirms them)
  phoneDisplay: "", // e.g. "+91 98765 43210"
  phoneDial: "", // digits only with country code, e.g. "919876543210"
  whatsappNumber: "", // digits only with country code. Leave empty to let the visitor pick a contact.
  email: "",
  address: "", // full street address
  hours: [
    // { days: "Mon to Sun", time: "11:00 AM to 11:00 PM" }
  ],

  // Google Maps embed. Replace with the restaurant's exact name + address once known.
  mapQuery: "Tumkur, Karnataka",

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
  { label: "Our story", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Signature", href: "#signature" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Find us", href: "#contact" },
];
