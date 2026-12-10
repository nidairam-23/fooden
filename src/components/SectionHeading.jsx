export default function SectionHeading({ title, intro, align = "center" }) {
  return (
    <header className={`section-heading text-${align}`}>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </header>
  );
}
