import { Link } from 'react-router-dom'
import { STORE } from '../data/store'
import { img } from '../lib/asset'
import './Hero.css'

/* Full-bleed photographic hero with a gold hairline frame inset from the
   viewport edge. The hero image is never lazy-loaded. */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src={img('hero-bridal.jpg')}
          alt="Hand-finished 22K gold necklaces and a pair of bangles resting on warm ivory silk"
          width="1920"
          height="960"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__frame" aria-hidden="true" />
      <div className="hero__body">
        <div>
          <p className="micro micro--pale micro--bare hero__kicker">The bridal edit · 2026</p>
          <h1 className="h1" id="hero-title">
            Gold that <em>remembers</em>
          </h1>
          <p className="hero__sub">
            Bridal sets, kundan, polki and everyday 22K — drawn, cast and finished in our own
            workroom behind the shop in Sadar Bazaar.
          </p>
          <p className="hero__cta">
            <Link className="ulink" to="/collections">
              See the collection
            </Link>
          </p>
        </div>
      </div>
      <p className="hero__sig">{STORE.signature}</p>
    </section>
  )
}
