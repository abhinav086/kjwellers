import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS, SORTS } from '../data/products'
import { STORE } from '../data/store'
import useWishlist from '../hooks/useWishlist'
import usePageMeta from '../hooks/usePageMeta'
import useReveal from '../hooks/useReveal'
import './Collections.css'

const PAGE_SIZE = 8
const CHIPS = [{ id: 'all', label: 'All' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label }))]

function sortProducts(list, sort) {
  const copy = [...list]
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => new Date(b.added) - new Date(a.added))
    default:
      return copy.sort((a, b) => a.featured - b.featured)
  }
}

export default function Collections() {
  const [params, setParams] = useSearchParams()
  const { ids: saved } = useWishlist()

  const cat = params.get('cat') || 'all'
  const sort = params.get('sort') || 'featured'
  const savedOnly = params.get('view') === 'saved'

  const [shown, setShown] = useState(PAGE_SIZE)

  // Changing any filter collapses the list back to the first page. Done during
  // render so the count and the grid never disagree for a frame.
  const filterKey = `${cat}|${sort}|${savedOnly}`
  const [shownFor, setShownFor] = useState(filterKey)
  if (shownFor !== filterKey) {
    setShownFor(filterKey)
    setShown(PAGE_SIZE)
  }

  const title = savedOnly
    ? 'Saved pieces'
    : cat !== 'all'
      ? CATEGORIES.find((c) => c.id === cat)?.label || 'Collections'
      : 'The collection'

  usePageMeta(
    `${title} — ${STORE.name}, ${STORE.city}`,
    `Browse ${PRODUCTS.length} pieces of gold, diamond, kundan, polki, silver and temple jewellery from ${STORE.name} in ${STORE.city}, ${STORE.region}. Every piece quoted by enquiry on WhatsApp.`,
  )

  function update(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: false })
  }

  const results = useMemo(() => {
    const filtered = PRODUCTS.filter((product) => {
      if (savedOnly && !saved.includes(product.id)) return false
      if (cat !== 'all' && !product.cats.includes(cat)) return false
      return true
    })
    return sortProducts(filtered, sort)
  }, [cat, sort, savedOnly, saved])

  const visible = results.slice(0, shown)
  useReveal(visible.length)

  return (
    <>
      <PageHero
        label={savedOnly ? 'Your shortlist' : 'Catalogue'}
        title={savedOnly ? 'Saved pieces' : 'Every piece in the counter'}
        lead={
          savedOnly
            ? 'The pieces you have kept on this device. Nothing here is reserved — message us and we will hold a piece for you.'
            : `There is no checkout and no price list here: gold moves every day. Pick what you like, then call or message and we will quote you properly, making charge and all.`
        }
        crumbs={[{ label: savedOnly ? 'Saved pieces' : 'Collections' }]}
      />

      <div className="filters">
        <div className="wrap filters__in">
          <div className="chips" role="group" aria-label="Filter by category">
            {CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className="chip"
                aria-pressed={cat === chip.id && !savedOnly}
                onClick={() => {
                  const next = new URLSearchParams(params)
                  next.delete('view')
                  if (chip.id === 'all') next.delete('cat')
                  else next.set('cat', chip.id)
                  setParams(next)
                }}
              >
                {chip.label}
              </button>
            ))}
            {savedOnly ? (
              <button
                type="button"
                className="chip chip--clear"
                onClick={() => {
                  const next = new URLSearchParams(params)
                  next.delete('view')
                  setParams(next)
                }}
              >
                Leave saved view
              </button>
            ) : null}
          </div>

          <div className="filters__row">
            <div className="filters__selects">
              <label className="field" htmlFor="filter-sort">
                <span>Sort by</span>
                <select
                  className="select"
                  id="filter-sort"
                  value={sort}
                  onChange={(e) => update('sort', e.target.value, 'featured')}
                >
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="filters__count" aria-live="polite">
              Showing <b>{visible.length}</b> of <b>{results.length}</b>{' '}
              {results.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="vh">Results</h2>
          {results.length === 0 ? (
            <div className="empty">
              <Icon name="sparkle" />
              <h2 className="h3">
                {savedOnly ? 'Nothing saved yet' : 'No pieces match that combination'}
              </h2>
              <p>
                {savedOnly
                  ? 'Tap the heart on any piece and it will be kept here on this device for your next visit.'
                  : 'Try another category, or ask us — a great deal of what we make never reaches the website.'}
              </p>
              <div className="empty__actions">
                <Link className="btn" to="/collections">
                  Clear all filters
                </Link>
                <Link className="btn btn--ghost" to="/contact">
                  Ask us instead
                </Link>
              </div>
            </div>
          ) : (
            <>
              <ul className="grid-products">
                {visible.map((product, i) => (
                  <li key={product.id} style={{ '--d': `${Math.min(i % PAGE_SIZE, 7) * 55}ms` }}>
                    <ProductCard product={product} eager={i < 4} />
                  </li>
                ))}
              </ul>

              {shown < results.length ? (
                <div className="loadmore">
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => setShown((n) => n + PAGE_SIZE)}
                  >
                    Load more ({results.length - shown} left)
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>
    </>
  )
}
