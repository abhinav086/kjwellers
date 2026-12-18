import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import Accordion from './Accordion'
import Icon from './Icon'
import ProductCard from './ProductCard'
import { categoryLabel, getProduct, relatedTo } from '../data/products'
import { STORE, productEnquiry, waLink } from '../data/store'
import { img } from '../lib/asset'
import { takeOpener } from '../lib/opener'
import useWishlist from '../hooks/useWishlist'
import './QuickView.css'

/* The product detail, as a dialog rather than a page. The open product lives in
   the URL as ?product=<id>, so a quick view is shareable, survives a reload and
   closes on browser Back. Rendered once at the app level, so a card on Home and
   a card in the catalogue both open it in place. */

function detailPanels(product) {
  return [
    {
      id: 'shipping',
      title: 'Shipping & timelines',
      body: [
        'In-stock pieces leave Dausa within two working days, insured to the full declared value, and reach most Indian addresses in three to five days. We share the tracking number on WhatsApp the moment it is dispatched.',
        'Commissioned and made-to-order pieces take six to ten weeks depending on the gold weight and the stone sourcing. We will photograph the piece at the wax, setting and polish stages so there are no surprises.',
      ],
    },
    {
      id: 'exchange',
      title: 'Exchange & buy-back',
      body: [
        'Any piece we made can be exchanged against its gold weight at the day’s rate, for as long as you own it. Stones and making charges are assessed separately and we will show you the arithmetic.',
        'Buy-back on our own hallmarked pieces is at the prevailing rate less a standard refining deduction, stated on the invoice on the day you buy.',
      ],
    },
    {
      id: 'care',
      title: 'Care',
      body: [
        product.cats.includes('kundan')
          ? 'Uncut kundan and polki sit in soft gold foil behind the stone. Keep them away from water, perfume, hair oil and ultrasonic cleaners — the foil lifts and the stone goes grey. A dry cotton cloth is all they need.'
          : 'Wipe with a dry cotton cloth after wearing, and keep each piece in its own pouch so nothing rubs. Perfume and hairspray before jewellery, never after.',
        'Bring the piece in whenever the shine dulls. Polishing and re-stringing are free, for life, on anything we made.',
      ],
    },
  ]
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function QuickView() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const id = params.get('product')
  const product = id ? getProduct(id) : null

  const panelRef = useRef(null)
  const scrollRef = useRef(null)
  const openerRef = useRef(null)
  const pushedRef = useRef(false)
  const prevIdRef = useRef(null)
  const firstRef = useRef(true)
  const titleRef = useRef('')
  const pathRef = useRef('')

  const [active, setActive] = useState(0)
  const [variant, setVariant] = useState(0)
  const thumbRefs = useRef([])
  const { has, toggle } = useWishlist()

  // Reset the gallery and variant when the dialog swaps to another piece.
  const [shownId, setShownId] = useState(id)
  if (shownId !== id) {
    setShownId(id)
    setActive(0)
    setVariant(0)
  }

  const close = useCallback(() => {
    if (pushedRef.current) {
      // we pushed this state, so stepping back is the tidiest way out
      navigate(-1)
      return
    }
    const next = new URLSearchParams(params)
    next.delete('product')
    setParams(next, { replace: true })
  }, [navigate, params, setParams])

  /* Opening and closing. Declared first so it reads document.activeElement —
     the card that was just clicked — before anything moves focus. */
  useEffect(() => {
    const was = prevIdRef.current
    prevIdRef.current = id

    if (id && !was) {
      const el = takeOpener() || document.activeElement
      openerRef.current = el && el !== document.body && el.isConnected ? el : null
      pushedRef.current = !firstRef.current
      titleRef.current = document.title
      pathRef.current = pathname
    } else if (!id && was) {
      const opener = openerRef.current
      openerRef.current = null
      pushedRef.current = false
      // Only put the old title back if we are still on the page the dialog was
      // opened from — otherwise the new page has already set its own.
      if (titleRef.current && pathRef.current === pathname) {
        document.title = titleRef.current
      }
      if (opener && opener.isConnected) opener.focus()
    }
    firstRef.current = false
  }, [id, pathname])

  /* Move focus into the dialog, reset its scroll, and name the page. */
  useEffect(() => {
    if (!product) return
    document.title = `${product.name} — ${STORE.name}, ${STORE.city}`
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    const panel = panelRef.current
    if (!panel) return
    const target = panel.querySelector('.qv__close') || panel
    target.focus()
  }, [product])

  /* Escape, the Tab trap, and the scroll lock behind the dialog. */
  useEffect(() => {
    if (!product) return undefined
    const panel = panelRef.current
    if (!panel) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab') return
      const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [product, close])

  if (!id) return null

  /* An unknown id in a shared link: say so inside the dialog rather than
     throwing the visitor onto a 404. */
  if (!product) {
    return (
      <div className="qv" data-open="true">
        <button type="button" className="qv__scrim" aria-label="Close" onClick={close} />
        <div
          className="qv__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Piece not found"
          ref={panelRef}
          tabIndex={-1}
        >
          <div className="qv__bar">
            <p className="micro">Quick view</p>
            <button type="button" className="iconbtn qv__close" onClick={close}>
              <Icon name="close" />
              <span className="vh">Close quick view</span>
            </button>
          </div>
          <div className="qv__scroll qv__missing" ref={scrollRef}>
            <h2 className="h3">That piece has left the counter</h2>
            <p className="meta">
              It may have been sold, renamed or made to order for someone else. The rest of the
              collection is still here.
            </p>
            <Link className="btn" to="/collections" onClick={close}>
              Browse the collection
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const saved = has(product.id)
  const shot = product.gallery[active] || product.gallery[0]
  const related = relatedTo(product, 6)

  function onThumbKeyDown(event) {
    const last = product.gallery.length - 1
    let next = null
    if (event.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (event.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    setActive(next)
    const node = thumbRefs.current[next]
    if (node) node.focus()
  }

  return (
    <div className="qv" data-open="true">
      <button type="button" className="qv__scrim" aria-label="Close quick view" onClick={close} />

      <div
        className="qv__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <div className="qv__bar">
          <p className="micro">{categoryLabel(product.cats[0])}</p>
          <button type="button" className="iconbtn qv__close" onClick={close}>
            <Icon name="close" />
            <span className="vh">Close quick view</span>
          </button>
        </div>

        <div className="qv__scroll" ref={scrollRef}>
          <div className="qv__gallery">
            <div className="qv__main">
              <img
                key={shot.file}
                src={img(shot.file)}
                alt={shot.alt}
                width="1000"
                height="1000"
                decoding="async"
              />
            </div>
            <div
              className="qv__thumbs"
              role="tablist"
              aria-label={`${product.name} — more views`}
              onKeyDown={onThumbKeyDown}
            >
              {product.gallery.map((frame, i) => (
                <button
                  key={frame.file}
                  type="button"
                  role="tab"
                  className="qv__thumb"
                  aria-selected={i === active}
                  tabIndex={i === active ? 0 : -1}
                  ref={(node) => {
                    thumbRefs.current[i] = node
                  }}
                  onClick={() => setActive(i)}
                >
                  <img
                    src={img(frame.file)}
                    alt=""
                    width="1000"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="vh">View {i + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <h2 className="h3 qv__title" id="qv-title">
            {product.name}
          </h2>

          <p className="qv__enq">Enquire for price</p>
          <p className="qv__ratenote">
            Every piece is quoted against the gold rate on the day, with the making charge
            written on your estimate before you agree to it. Message or call and we will
            quote you properly.
          </p>

          <p className="prose qv__desc">{product.description}</p>

          {product.variants?.length ? (
            <div className="qv__variants">
              <p className="micro micro--bare qv__variantlabel" id="qv-variant-label">
                {product.variantLabel}
              </p>
              <div className="variants" role="group" aria-labelledby="qv-variant-label">
                {product.variants.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    className="variant"
                    aria-pressed={variant === i}
                    onClick={() => setVariant(i)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="qv__ctas">
            <a
              className="btn btn--gold"
              href={waLink(
                `${productEnquiry(product)} (${product.variantLabel}: ${
                  product.variants?.[variant] ?? 'any'
                })`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Enquire on WhatsApp
            </a>
            <a className="btn btn--ghost" href={STORE.phone.href}>
              <Icon name="phone" />
              Call the store
            </a>
            <button
              type="button"
              className="wishline"
              aria-pressed={saved}
              onClick={() => toggle(product.id)}
            >
              <Icon name="heart" />
              {saved ? 'Saved to your list' : 'Save this piece'}
            </button>
          </div>

          <h3 className="vh">Specification</h3>
          <table className="spec">
            <tbody>
              <tr>
                <th scope="row">Purity</th>
                <td>{product.purity}</td>
              </tr>
              <tr>
                <th scope="row">Gross weight</th>
                <td>{product.weight}</td>
              </tr>
              <tr>
                <th scope="row">Stones</th>
                <td>{product.stone}</td>
              </tr>
              <tr>
                <th scope="row">Hallmark</th>
                <td>BIS hallmarked with a six-digit HUID, stamped before it leaves the bench</td>
              </tr>
              <tr>
                <th scope="row">Making charges</th>
                <td>Quoted per gram and written on your estimate — never a blanket percentage</td>
              </tr>
              <tr>
                <th scope="row">Reference</th>
                <td>{product.id}</td>
              </tr>
            </tbody>
          </table>

          <h3 className="vh">Shipping, exchange and care</h3>
          <Accordion items={detailPanels(product)} defaultOpen={['shipping']} />

          <p className="note-strip qv__note">
            <Icon name="info" />
            <span>
              There is no cart on this site. Send an enquiry and we will reply with the
              day&rsquo;s price, the making charge and a photograph of the actual piece.
            </span>
          </p>

          <div className="qv__related">
            <h3 className="micro">You may also like</h3>
            <ul>
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} headingLevel="h4" replaceLink reveal={false} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
