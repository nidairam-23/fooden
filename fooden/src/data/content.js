// ============================================================
// PAGE CONTENT: text for the non-menu sections.
// All of this is placeholder copy until Fooden confirms real details.
// ============================================================
export const aboutContent = {
  title: "About Fooden",
  paragraphs: [
    "This is placeholder text. Replace it with Fooden's real story: who started it, what the food is about and what guests should expect.",
    "Keep it to two short paragraphs. Guests read this section quickly.",
  ],
  image: "", // file name inside src/assets/images/
};

export const highlights = [
  { icon: "FaUtensils", title: "Your highlight one", text: "Describe a real strength of the restaurant here." },
  { icon: "FaLeaf", title: "Your highlight two", text: "For example, fresh ingredients or a house speciality." },
  { icon: "FaGlassCheers", title: "Your highlight three", text: "For example, family dining or celebration tables." },
  { icon: "FaMotorcycle", title: "Your highlight four", text: "For example, takeaway or home delivery." },
];

// Icons available: any name from react-icons/fa. Add it to ICONS in Highlights.jsx / WhyUs.jsx.
export const whyChooseUs = [
  { icon: "FaLeaf", title: "Reason one", text: "Replace with a verified reason guests choose Fooden." },
  { icon: "FaHeart", title: "Reason two", text: "Replace with a verified reason guests choose Fooden." },
  { icon: "FaClock", title: "Reason three", text: "Replace with a verified reason guests choose Fooden." },
  { icon: "FaUsers", title: "Reason four", text: "Replace with a verified reason guests choose Fooden." },
];

// Gallery: put photos in src/assets/images/ and add the file name in "image".
export const galleryItems = [
  { id: 1, caption: "Dining room", image: "" },
  { id: 2, caption: "Signature plate", image: "" },
  { id: 3, caption: "Kitchen", image: "" },
  { id: 4, caption: "Dessert counter", image: "" },
  { id: 5, caption: "Evening ambience", image: "" },
  { id: 6, caption: "Family table", image: "" },
];

// Sample reviews only. Replace with real, permitted customer reviews.
export const testimonials = [
  { id: 1, name: "Sample Guest", detail: "Sample review", text: "This is sample text showing where a real customer review will appear." },
  { id: 2, name: "Sample Guest", detail: "Sample review", text: "Add the guest's own words here, with their permission." },
  { id: 3, name: "Sample Guest", detail: "Sample review", text: "Three to five short reviews work best." },
];
