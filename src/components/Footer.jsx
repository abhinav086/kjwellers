import { Link } from 'react-router-dom'
import Icon from './Icon'
import { STORE } from '../data/store'
import { img } from '../lib/asset'
import './Footer.css'

const YEAR = new Date().getFullYear()

const QUICK = [
  { to: '/collections', label: 'All collections' },
  { to: '/collections?cat=bridal', label: 'Bridal sets' },
  { to: '/collections?cat=gold', label: 'Gold' },
  { to: '/collections?cat=diamond', label: 'Diamond' },
  { to: '/collections?cat=kundan', label: 'Kundan & polki' },
  { to: '/collections?cat=silver', label: 'Silver' },
]

const POLICY = [
  { to: '/#heritage', label: 'Our story' },
  { to: '/#craft', label: 'How we make it' },
  { to: '/#values', label: 'What we promise' },
  { to: '/contact#faq', label: 'Exchange & hallmarking' },
  { to: '/contact', label: 'Book an appointment' },
]

const MARKS = [
  { icon: 'hallmark', label: 'BIS Hallmark 916' },
  { icon: 'diamond', label: 'IGI / GIA certified' },
  { icon: 'exchange', label: 'Lifetime exchange' },
  { icon: 'truck', label: 'Insured delivery' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src={img('monogram.png')}
              alt=""
              width="634"
              height="634"
              loading="lazy"
              decoding="async"
            />
            <p>
              A family jewellery house in Sadar Bazaar. We make, hallmark and repair under one
              roof, price against the day&rsquo;s rate, and write the making charge on the bill
              before you agree to it.
            </p>
            <p className="footer__sig">{STORE.signature}</p>
          </div>

          <div>
            <h4>Visit us</h4>
            <address>
              {STORE.address.name}
              <br />
              {STORE.address.street}
              <br />
              {STORE.address.locality}, {STORE.address.region} {STORE.address.postalCode}
            </address>
            <ul className="footer__list footer__contact">
              <li>
                <a href={STORE.phone.href}>{STORE.phone.display}</a>
              </li>
              <li>
                <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
              </li>
              <li className="footer__hours">{STORE.hours.summary}</li>
            </ul>
            <ul className="social">
              {STORE.social.map((item) => (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <Icon name={item.id} title={item.label} />
                    </a>
                  ) : (
                    <span
                      className="social__placeholder"
                      title={`${item.label} — add the URL in src/data/store.js`}
                    >
                      <Icon name={item.id} />
                      <span className="vh">{item.label}, not linked yet</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>The collections</h4>
            <ul className="footer__list">
              {QUICK.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Good to know</h4>
            <ul className="footer__list">
              {POLICY.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="footer__marks">
          {MARKS.map((mark) => (
            <li className="footer__mark" key={mark.label}>
              <Icon name={mark.icon} />
              {mark.label}
            </li>
          ))}
        </ul>

        <div className="footer__bottom">
          <p>
            &copy; {YEAR} {STORE.name}, {STORE.city}. All rights reserved.
          </p>
          <ul>
            <li>Every piece is quoted by enquiry, against the day&rsquo;s gold rate.</li>
            <li>This site takes enquiries only — there is no online checkout.</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
