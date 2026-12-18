import { Link } from 'react-router-dom'
import { img } from '../lib/asset'
import './JournalStrip.css'

/* Three editorial teasers. Each one anchors into a real section of Our Story
   rather than pointing at a page that does not exist. */
const ENTRIES = [
  {
    id: 'bridal-edit',
    kicker: 'Styling',
    title: 'Styling the modern bride',
    text: 'How much is enough — choosing between a choker, a rani haar and both, and why the tikka decides the rest.',
    image: 'journal-bridal-edit.jpg',
    alt: 'A bridal kundan set photographed on ivory silk',
    to: '/#heritage',
  },
  {
    id: 'polki-care',
    kicker: 'Care',
    title: 'Caring for polki and kundan',
    text: 'Uncut stones are set in soft gold foil. Water, ultrasonic cleaners and perfume are the three things to keep away.',
    image: 'journal-polki-care.jpg',
    alt: 'A detail of a polki choker with pearl drops',
    to: '/#craft',
  },
  {
    id: 'hallmark',
    kicker: 'Buying well',
    title: 'How to read a hallmark',
    text: 'The BIS mark, the 916 purity number and the six-digit HUID — what each one tells you, and what none of them covers.',
    image: 'journal-hallmark.jpg',
    alt: 'Plain gold bangles and a chain on cream silk',
    to: '/#values',
  },
]

export default function JournalStrip() {
  return (
    <ul className="journal">
      {ENTRIES.map((entry, i) => (
        <li key={entry.id} data-reveal style={{ '--d': `${i * 90}ms` }}>
          <Link className="jcard" to={entry.to}>
            <span className="jcard__media">
              <img
                src={img(entry.image)}
                alt={entry.alt}
                width="1000"
                height="750"
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="jcard__kicker">{entry.kicker}</span>
            <h3 className="jcard__title">{entry.title}</h3>
            <span className="jcard__text">{entry.text}</span>
            <span className="jcard__more ulink">Read on</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
