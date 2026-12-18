/* On every route change: reset the scroll position and move focus to the page
   heading so a screen-reader user is told where they have landed. An in-page
   fragment (e.g. /about#craft) scrolls to that section instead. */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.replace('#', '')) : null

    // An in-page anchor should land on that section; anything else goes to
    // the top of the new page. Either way focus follows, so a screen-reader
    // user is told where they have arrived.
    const landing = target || document.querySelector('main h1')

    if (target) {
      target.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }

    if (landing) {
      landing.setAttribute('tabindex', '-1')
      landing.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return null
}
