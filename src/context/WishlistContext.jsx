/* Wishlist state, persisted to localStorage. Every read and write is guarded —
   private windows, blocked site data and quota errors all degrade to an
   in-memory list rather than a broken page. */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { WishlistContext } from './wishlist-context'

const STORAGE_KEY = 'kj.wishlist.v1'

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(readStored)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // Storage unavailable — the wishlist still works for this visit.
    }
  }, [ids])

  const toggle = useCallback((id) => {
    setIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    )
  }, [])

  const clear = useCallback(() => setIds([]), [])

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      has: (id) => ids.includes(id),
      toggle,
      clear,
    }),
    [ids, toggle, clear],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
