import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { STORE, waLink } from '../data/store'
import { img } from '../lib/asset'
import useWishlist from '../hooks/useWishlist'
import './Header.css'

const NAV = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/collections', label: 'Collections', index: '02' },
  { to: '/contact', label: 'Visit Us', index: '03' },
]

function isCurrent(item, location) {
  if (item.to === '/') return location.pathname === '/'
  return location.pathname.startsWith(item.to)
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const location = useLocation()
  const { count } = useWishlist()
  const panelRef = useRef(null)
  const burgerRef = useRef(null)
  const drawerId = useId()

  /* sticky header: shrink and gain a hairline once the announcement bar is gone */
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setStuck(window.scrollY > 56)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    if (burgerRef.current) burgerRef.current.focus()
  }, [])

  /* Close the drawer whenever the route changes — including on back/forward,
     which an onClick handler would miss. Done during render so the drawer is
     never painted open over the new page. */
  const routeKey = `${location.pathname}${location.search}`
  const [openFor, setOpenFor] = useState(routeKey)
  if (openFor !== routeKey) {
    setOpenFor(routeKey)
    if (open) setOpen(false)
  }

  /* focus trap, Escape to close, and no scrolling behind the drawer */
  useEffect(() => {
    if (!open) return undefined
    const panel = panelRef.current
    if (!panel) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const selector =
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
    const first = panel.querySelector(selector)
    if (first) first.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab') return
      const items = Array.from(panel.querySelectorAll(selector)).filter(
        (el) => el.offsetParent !== null,
      )
      if (items.length === 0) return
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close])

  const wishLabel =
    count > 0 ? `Saved pieces, ${count} saved` : 'Saved pieces, none saved yet'

  return (
    <>
      <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
        <div className="wrap header__in">
          <nav className="nav" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                aria-current={isCurrent(item, location) ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="iconbtn burger"
            ref={burgerRef}
            aria-expanded={open}
            aria-controls={drawerId}
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
            <span className="vh">Open menu</span>
          </button>

          <Link to="/" className="brand" aria-label={`${STORE.name}, ${STORE.city} — home`}>
            <img
              src={img('logo.png')}
              alt={`${STORE.name}, ${STORE.city}`}
              width="654"
              height="598"
              decoding="async"
            />
          </Link>

          <div className="header__actions">
            <Link
              to="/collections"
              className="iconbtn"
              aria-label="Search the collections"
            >
              <Icon name="search" />
            </Link>

            {/* Staff sign-in for the rate board. Deliberately an unlabelled
                icon: the shop needs it, customers have no account here. */}
            <Link to="/admin" className="iconbtn" aria-label="Staff sign in — rate board">
              <Icon name="lock" />
            </Link>

            <Link
              to="/collections?view=saved"
              className="iconbtn iconbtn--wish"
              aria-label={wishLabel}
            >
              <Icon name="heart" />
              {count > 0 ? (
                <span className="wish-count" aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </Link>

            <a
              className="btn btn--gold header__cta"
              href={waLink(
                `Namaste ${STORE.name}. I found you online and would like to ask about a piece.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Enquire
            </a>
          </div>
        </div>
      </header>

      <div className="drawer" data-open={open} id={drawerId}>
        <button
          type="button"
          className="drawer__scrim"
          tabIndex={-1}
          aria-hidden="true"
          onClick={close}
        />
        <div
          className="drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          ref={panelRef}
        >
          <div className="drawer__top">
            <img
              src={img('logo.png')}
              alt={`${STORE.name}, ${STORE.city}`}
              width="654"
              height="598"
              decoding="async"
            />
            <button type="button" className="iconbtn drawer__close" onClick={close}>
              <Icon name="close" />
              <span className="vh">Close menu</span>
            </button>
          </div>

          <nav className="drawer__nav" aria-label="Primary, mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isCurrent(item, location) ? 'page' : undefined}
              >
                {item.label}
                <span aria-hidden="true">{item.index}</span>
              </Link>
            ))}
          </nav>

          <div className="drawer__foot">
            <a
              className="btn btn--onDark btn--wide"
              href={waLink(`Namaste ${STORE.name}. I would like to ask about a piece.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Enquire on WhatsApp
            </a>
            <p className="meta">
              <a href={STORE.phone.href}>{STORE.phone.display}</a>
              <br />
              {STORE.address.oneLine}
            </p>
            <p className="drawer__sig">{STORE.signature}</p>
          </div>
        </div>
      </div>
    </>
  )
}
