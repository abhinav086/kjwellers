import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { categoryLabel } from '../data/products'
import { img } from '../lib/asset'
import { rememberOpener } from '../lib/opener'
import useWishlist from '../hooks/useWishlist'
import './ProductCard.css'

/* Driven entirely by props — the same card serves the home rails, the
   collections grid and the "you may also like" strip inside the quick view.
   Opening a piece adds ?product=<id> to the current URL, which the QuickView
   dialog listens for. It stays a real link, so it is shareable and a
   middle-click still works. */
export default function ProductCard({
  product,
  eager = false,
  headingLevel = 'h3',
  replaceLink = false,
  reveal = true,
}) {
  const { has, toggle } = useWishlist()
  const location = useLocation()
  const saved = has(product.id)
  const Heading = headingLevel

  const to = useMemo(() => {
    const next = new URLSearchParams(location.search)
    next.set('product', product.id)
    return { pathname: location.pathname, search: `?${next.toString()}` }
  }, [location.pathname, location.search, product.id])

  return (
    <article className="card" data-reveal={reveal ? '' : undefined}>
      <div className="card__media">
        <img
          src={img(product.image)}
          alt={product.alt}
          width="1000"
          height="1000"
          loading={eager ? undefined : 'lazy'}
          decoding="async"
        />
        <Link
          className="card__link"
          to={to}
          replace={replaceLink}
          onClick={(event) => rememberOpener(event.currentTarget)}
        >
          <span className="vh">Quick view: {product.name}</span>
        </Link>
        {product.badge ? (
          <span className={`badge${product.badge === 'Made to order' ? ' badge--dark' : ''}`}>
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          className="wish"
          aria-pressed={saved}
          onClick={() => toggle(product.id)}
        >
          <Icon name="heart" />
          <span className="vh">
            {saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          </span>
        </button>
      </div>

      <div className="card__body">
        <p className="card__cat">{categoryLabel(product.cats[0])}</p>
        <Heading className="card__name">
          <Link
            to={to}
            replace={replaceLink}
            onClick={(event) => rememberOpener(event.currentTarget)}
          >
            {product.name}
          </Link>
        </Heading>
        <p className="card__enq">Enquire for price</p>
      </div>
    </article>
  )
}
