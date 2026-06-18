export default function SectionHeading({ label, title, text }) {
  return (
    <div className="section-heading">
      <span>{label}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}
