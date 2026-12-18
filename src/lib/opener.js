/* Which element opened the quick view, so Escape can hand focus back to it.
   Inferring it from document.activeElement is unreliable — Safari does not
   focus a link on click, and neither does a programmatic click. */
let opener = null

export function rememberOpener(element) {
  opener = element || null
}

export function takeOpener() {
  const element = opener
  opener = null
  return element
}
