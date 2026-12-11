// Turns a file name from the data files into a real image URL.
// Vite needs this glob so that images in src/assets/images are bundled.
const files = import.meta.glob("../assets/images/*.{jpg,jpeg,png,webp,avif,svg}", {
  eager: true,
  import: "default",
});

export function getImage(fileName) {
  if (!fileName) return null;
  if (/^https?:\/\//i.test(fileName)) return fileName;
  return files[`../assets/images/${fileName}`] || null;
}
