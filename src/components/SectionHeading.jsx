export default function SectionHeading({ eyebrow, title, description, action }) {
  return <div className="section-heading"><div><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2></div><div className="section-heading-side">{description && <p>{description}</p>}{action}</div></div>;
}
