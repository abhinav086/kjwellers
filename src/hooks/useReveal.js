/* Staggered fade-and-rise on scroll. Collapses to no motion when the visitor
   asks for reduced motion, and when IntersectionObserver is unavailable.
   Pass a scalar `key` (e.g. the number of visible cards) to re-scan after the
   page has rendered new elements. */
import { useEffect } from 'react'

export default function useReveal(key) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]:not(.is-in)'))
    if (nodes.length === 0) return undefined

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [key])
}
