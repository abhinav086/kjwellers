/* A hash href would be read as a route by HashRouter, so the skip link moves
   focus itself rather than changing the URL. */
export default function SkipLink() {
  function jump(event) {
    event.preventDefault()
    const main = document.getElementById('main')
    if (!main) return
    main.setAttribute('tabindex', '-1')
    main.focus({ preventScroll: true })
    main.scrollIntoView({ block: 'start' })
  }

  return (
    <a className="skip-link" href="#main" onClick={jump}>
      Skip to content
    </a>
  )
}
