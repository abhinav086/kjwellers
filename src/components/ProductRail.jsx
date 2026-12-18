import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'
import './ProductRail.css'

/* A scroll-snap rail with real prev/next buttons. The buttons simply scroll
   the list, so keyboard tabbing and trackpad swiping keep working. */
export default function ProductRail({ label, title, note, products, children, id }) {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const sync = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 2)
    setAtEnd(el.scrollLeft >= max - 2)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return undefined
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      el.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sync, products])

  function nudge(direction) {
    const el = trackRef.current
    if (!el) return
    const first = el.firstElementChild
    const step = first ? first.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <section className="section rail-section" aria-labelledby={id}>
      <div className="wrap">
        <SectionHeading label={label} title={title} note={note} id={id}>
          {children}
          <div className="rail__nav">
            <button
              type="button"
              className="arrowbtn"
              onClick={() => nudge(-1)}
              disabled={atStart}
            >
              <Icon name="left" />
              <span className="vh">Scroll back</span>
            </button>
            <button
              type="button"
              className="arrowbtn"
              onClick={() => nudge(1)}
              disabled={atEnd}
            >
              <Icon name="right" />
              <span className="vh">Scroll forward</span>
            </button>
          </div>
        </SectionHeading>

        <ul className="rail" ref={trackRef} tabIndex={0} aria-label={title}>
          {products.map((product, i) => (
            <li key={product.id} style={{ '--d': `${Math.min(i, 5) * 70}ms` }}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
