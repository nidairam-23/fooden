// ============================================================
// MENU DATA: edit dishes here.
// - category: any text. New categories appear as filter chips automatically.
// - price: a number (rupees) or null. null shows "Ask us".
// - veg: true / false (shows the green or red dot)
// - image: file name inside src/assets/images/ (e.g. "paneer.jpg"). "" shows a placeholder.
// - signature: true to also list it in the Signature Dishes section.
// - sample: true marks placeholder dishes. Remove this field for real ones.
// ============================================================
export const menuItems = [
  { id: 1, name: "Sample Starter One", category: "Starters", description: "Short description of the dish goes here.", price: null, veg: true, image: "", signature: false, sample: true },
  { id: 2, name: "Sample Starter Two", category: "Starters", description: "Short description of the dish goes here.", price: null, veg: false, image: "", signature: false, sample: true },
  { id: 3, name: "Sample Main One", category: "Main Course", description: "Short description of the dish goes here.", price: null, veg: true, image: "", signature: true, sample: true },
  { id: 4, name: "Sample Main Two", category: "Main Course", description: "Short description of the dish goes here.", price: null, veg: false, image: "", signature: true, sample: true },
  { id: 5, name: "Sample Rice Dish", category: "Biryani & Rice", description: "Short description of the dish goes here.", price: null, veg: false, image: "", signature: true, sample: true },
  { id: 6, name: "Sample Bread", category: "Breads", description: "Short description of the dish goes here.", price: null, veg: true, image: "", signature: false, sample: true },
  { id: 7, name: "Sample Dessert", category: "Desserts", description: "Short description of the dish goes here.", price: null, veg: true, image: "", signature: false, sample: true },
  { id: 8, name: "Sample Drink", category: "Beverages", description: "Short description of the dish goes here.", price: null, veg: true, image: "", signature: false, sample: true },
];
