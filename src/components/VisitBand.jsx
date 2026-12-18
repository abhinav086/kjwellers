import { Link } from 'react-router-dom'
import Icon from './Icon'
import { STORE, waLink } from '../data/store'
import { img } from '../lib/asset'
import './VisitBand.css'

export default function VisitBand() {
  return (
    <section className="band-dark visit" aria-labelledby="visit-title">
      <div className="visit__media">
        <img
          src={img('store-showroom.jpg')}
          alt="An illustrated plate of the arched display niches in the Dausa showroom"
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="visit__body">
        <p className="micro micro--pale">Visit the store</p>
        <h2 className="h2" id="visit-title">
          Sadar Bazaar, Dausa
        </h2>
        <p className="lead">
          Tea is on. Bring the old pieces you want to exchange and we will weigh them in front of
          you — no back room, no guessing.
        </p>

        <dl className="visit__rows">
          <div className="visit__row">
            <dt>Address</dt>
            <dd>
              {STORE.address.street}, {STORE.address.locality}, {STORE.address.region}{' '}
              {STORE.address.postalCode}
            </dd>
          </div>
          <div className="visit__row">
            <dt>Hours</dt>
            <dd>{STORE.hours.summary}</dd>
          </div>
          <div className="visit__row">
            <dt>Phone</dt>
            <dd>
              <a href={STORE.phone.href}>{STORE.phone.display}</a>
            </dd>
          </div>
        </dl>

        <div className="visit__actions">
          <a
            className="btn btn--onDark"
            href={STORE.maps.directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="pin" />
            Get directions
          </a>
          <a
            className="btn btn--outlineDark"
            href={waLink(
              `Namaste ${STORE.name}. I would like to visit the showroom — when would suit?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" />
            Book a visit
          </a>
          <Link className="btn btn--outlineDark" to="/contact">
            All contact details
          </Link>
        </div>
      </div>
    </section>
  )
}
