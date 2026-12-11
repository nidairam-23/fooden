// ============================================================
// SITE CONFIG: the ONE file for business details.
// Empty strings ("") mean "not verified yet". Sections that need
// a value will show a neutral placeholder instead of fake data.
// ============================================================
export const siteConfig = {
  name: "Hotel Food Inn",
  city: "Tumkur, Karnataka, India",
  tagline: "Kebabs, biryani & more",
  heroText:
    "From smoky kebabs and flame-grilled chicken to fragrant biryani and mandi, find your next favourite at Hotel Food Inn Kebabs.",

  // Contact details (fill in once the owner confirms them)
  phoneDisplay: "+91 90607 70100",
  phoneDial: "919060770100",
  whatsappNumber: "919060770100",
  email: "",
  address: "Near SIT College, Gangothri Road",
  hours: [{ days: "Daily", time: "10:00 AM to 11:00 PM" }],

  // Google Maps embed. Replace with the restaurant's exact name + address once known.
  mapQuery: "Hotel Food Inn Kebabs, Near SIT College, Gangothri Road, Tumkur",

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
  { label: "Find us", href: "#contact" },
];
