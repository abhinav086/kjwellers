import { HashRouter, Route, Routes } from 'react-router-dom'
import AnnouncementBar from './components/AnnouncementBar'
import ArchDefs from './components/ArchDefs'
import Footer from './components/Footer'
import Header from './components/Header'
import QuickView from './components/QuickView'
import RouteEffects from './components/RouteEffects'
import SkipLink from './components/SkipLink'
import { RatesProvider } from './context/RatesContext'
import { WishlistProvider } from './context/WishlistContext'
import Admin from './pages/Admin'
import Collections from './pages/Collections'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

/* HashRouter, not BrowserRouter: the built site has to open from file:// and
   from any host with no rewrite rules. See vite.config.js (base: './').
   Three pages — product detail is the QuickView dialog, driven by ?product=. */
export default function App() {
  return (
    <HashRouter>
      <WishlistProvider>
        <RatesProvider>
          <ArchDefs />
          <SkipLink />
          <RouteEffects />
          <AnnouncementBar />
          <Header />
          <main id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/contact" element={<Contact />} />
              {/* Staff only — not in the customer navigation. */}
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <QuickView />
        </RatesProvider>
      </WishlistProvider>
    </HashRouter>
  )
}
