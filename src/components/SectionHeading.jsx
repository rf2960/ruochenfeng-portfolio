export function SectionHeading({ index, kicker, title, description }) {
  return (
    <header className="section-heading">
      <p className="section-index">{index}</p>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <p className="section-description">{description}</p>
    </header>
  );
}
