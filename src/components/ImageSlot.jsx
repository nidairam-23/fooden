import { getImage } from "../utils/images.js";

// Shows a real photo if a file name is given, otherwise a clearly labelled placeholder.
export default function ImageSlot({ file, alt, label = "Photo placeholder", className = "", loading = "lazy" }) {
  const src = getImage(file);
  if (src) return <img src={src} alt={alt} className={`image-slot ${className}`} loading={loading} decoding="async" />;
  return (
    <div className={`image-slot image-slot--empty ${className}`} role="img" aria-label={`${alt} (placeholder)`}>
      <span>{label}</span>
    </div>
  );
}
