/* Resolve a file in public/images/ against Vite's base.
   With base: './' this yields './images/x.jpg', which is what makes the build
   work from file://, from a sub-directory and from a static host alike. */
const BASE = import.meta.env.BASE_URL || '/'

export function img(file) {
  return `${BASE}images/${file}`
}
