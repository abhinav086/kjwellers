import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { STORE, waLink } from '../data/store'
import { img } from '../lib/asset'
import usePageMeta from '../hooks/usePageMeta'
import './NotFound.css'

/* Also rendered by <Product> when an unknown :id is requested. */
export default function NotFound({ reason = 'page' }) {
  const isPiece = reason === 'piece'

  usePageMeta(
    `${isPiece ? 'Piece not found' : 'Page not found'} — ${STORE.name}, ${STORE.city}`,
    'That address is not part of this catalogue. Browse the collection or ask us directly.',
  )

  return (
    <section className="nf band-dark">
      <div className="wrap nf__in">
        <img
          className="nf__mark"
          src={img('monogram.png')}
          alt=""
          width="634"
          height="634"
          decoding="async"
        />
        <p className="micro micro--pale micro--bare">Error 404</p>
        <h1 className="h1">
          {isPiece ? 'That piece has left the counter' : 'This page is not in the catalogue'}
        </h1>
        <p className="lead">
          {isPiece
            ? 'It may have been sold, renamed or made to order for someone else. The rest of the collection is still here.'
            : 'The address you followed does not exist on this site. Nothing is lost — start from the collection.'}
        </p>
        <div className="nf__actions">
          <Link className="btn btn--onDark" to="/collections">
            Browse the collection
          </Link>
          <Link className="btn btn--outlineDark" to="/">
            Back to the front
          </Link>
          <a
            className="btn btn--outlineDark"
            href={waLink(
              `Namaste ${STORE.name}. I was looking for something on your site and could not find it.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" />
            Ask us
          </a>
        </div>
        <p className="nf__sig">{STORE.signature}</p>
      </div>
    </section>
  )
}
