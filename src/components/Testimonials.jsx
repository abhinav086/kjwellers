import './Testimonials.css'

const REVIEWS = [
  {
    id: 'anjali',
    quote:
      'They weighed the old set in front of me, showed the rate board, and the exchange came to more than I had been quoted elsewhere. No argument, no running around.',
    name: 'Anjali Sharma',
    city: 'Dausa',
    initials: 'AS',
  },
  {
    id: 'rekha',
    quote:
      'I ordered my daughter’s polki choker eight weeks before the wedding and they sent photographs at every stage. It arrived two days early.',
    name: 'Rekha Agarwal',
    city: 'Jaipur',
    initials: 'RA',
  },
  {
    id: 'mahesh',
    quote:
      'The making charge was written on the estimate before I agreed. That is rarer than it should be, and it is why my family has bought here for thirty years.',
    name: 'Mahesh Gupta',
    city: 'Bandikui',
    initials: 'MG',
  },
]

export default function Testimonials() {
  return (
    <ul className="quotes">
      {REVIEWS.map((review, i) => (
        <li key={review.id} data-reveal style={{ '--d': `${i * 90}ms` }}>
          <figure className="quote">
            <span className="quote__mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              <p>{review.quote}</p>
            </blockquote>
            <figcaption className="quote__who">
              <span className="quote__ini" aria-hidden="true">
                {review.initials}
              </span>
              <span>
                <b>{review.name}</b>
                <span>{review.city}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
