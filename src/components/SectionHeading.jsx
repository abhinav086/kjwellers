import './SectionHeading.css'

/* Micro-label + large serif heading on the left, controls on the right. */
export default function SectionHeading({ label, title, note, children, id }) {
  return (
    <div className="sec-head" data-reveal>
      <div className="sec-head__text">
        {label ? <p className="micro">{label}</p> : null}
        <h2 className="h2" id={id}>
          {title}
        </h2>
        {note ? <p className="lead sec-head__note">{note}</p> : null}
      </div>
      {children ? <div className="sec-head__aside">{children}</div> : null}
    </div>
  )
}
