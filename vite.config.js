import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/* Browsers refuse to load `<script type="module">` over file:// — the origin is
   opaque, so the module request fails CORS. The site has to open by
   double-clicking dist/index.html, so the bundle is emitted as a single classic
   script, and this plugin rewrites the tags Vite emits: it drops
   `type="module"` and `crossorigin`, and adds `defer` so the classic script
   still runs after #root has been parsed. It only touches tags with a src/href
   of our own, so the Google Fonts preconnect keeps its crossorigin and the
   JSON-LD block is left alone. */
function fileProtocolCompat() {
  return {
    name: 'kj-file-protocol-compat',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml(html) {
      const stripped = html.replace(/<script\b[^>]*\ssrc=[^>]*>/g, (tag) =>
        tag
          .replace(/\s+type="module"/, '')
          .replace(/\s+crossorigin/, '')
          // a module script is deferred by default; a classic one in <head>
          // would run before #root exists, so put the deferral back
          .replace(/<script/, '<script defer'),
      )
      // same for our own stylesheet; the Google Fonts preconnect keeps its
      // crossorigin, because that one genuinely is cross-origin
      return stripped.replace(/<link\b[^>]*>/g, (tag) =>
        /href="(https?:)?\/\//.test(tag) ? tag : tag.replace(/\s+crossorigin/, ''),
      )
    },
  }
}

// Relative base so dist/ works from file://, from a sub-directory and from any
// dumb static host. Paired with HashRouter — see src/App.jsx.
export default defineConfig({
  base: './',
  plugins: [react(), fileProtocolCompat()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
})
