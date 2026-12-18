# Khandelwal Jewellers — Dausa (`kjdausa`)

A static catalogue-and-enquiry site for a family jewellery house in Sadar Bazaar, Dausa,
Rajasthan. Built with Vite + React 19 and plain CSS; it compiles to a folder of files you can
drop on any host.

**There is deliberately no cart, no checkout and no prices.** A local jeweller prices against the
day's gold rate, so the site shows no figures at all: every piece reads *"Enquire for price"* and
every call to action leads to WhatsApp or the telephone. The only thing the site stores is a wishlist, kept in the visitor's own browser.

---

## Quick start

```bash
npm install      # once
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the built dist/ to check it before uploading
npm run lint     # oxlint
```

Node 20+ is required (built and tested on Node 25.9.0, npm 11.18.0).

---

## 1. How the site is put together

Three pages, plus a 404:

| Route | Page | What is on it |
|---|---|---|
| `/` | **Home** | Hero, trust row, trending rail, the six category tiles, the house story (`#heritage`, the 1982→today timeline and the founder's pull quote), the bench (`#craft`), what we promise (`#values`), newest pieces, journal teasers, reviews, visit band, newsletter |
| `/collections` | **Collections** | The whole catalogue with category chips, sort, result count, load-more, empty state and the saved-pieces view |
| `/contact` | **Visit Us** | Address, hours, phone/WhatsApp/email cards, map, who you will meet, the appointment form and the FAQ |
| anything else | **404** | In-brand, with a way back |

**Product detail is a quick-view dialog, not a page.** Clicking any product card — on a Home
rail, in the Collections grid, or in the dialog's own "you may also like" strip — adds
`?product=<id>` to the current URL and slides in a panel with the gallery, description,
specification, variants, enquiry buttons and the shipping/exchange/care accordion.

Because the open product lives in the URL, a quick view is shareable, survives a reload and
closes when the visitor presses Back. It is a real dialog: `role="dialog"`, `aria-modal="true"`,
focus moves in on open, Tab is trapped inside it, Escape closes it and hands focus back to the
card that opened it, and the page behind it cannot scroll while it is open.

---

## 2. The details to change before going live

Everything the shop owns — phone number, WhatsApp number, email, address, hours,
social links — lives in **one file**:

### `src/data/store.js`

| Field | Current placeholder | What to do |
|---|---|---|
| `phone.display` | `+91 98XXX XXXXX` | The number as you want it printed |
| `phone.href` | `tel:+919800000000` | The same number as `tel:+91XXXXXXXXXX`, digits only |
| `whatsapp.number` | `919800000000` | Country code + number, **digits only, no `+`** |
| `whatsapp.display` | `+91 98XXX XXXXX` | How the WhatsApp number is printed |
| `email` | `care@kjdausa.com` | The real address |
| `address.*` | Sadar Bazaar, Dausa, Rajasthan 303303 | The real address, line by line |
| `hours.summary` / `hours.rows` | Mon–Sat 10:30–20:30, Sun by appointment | Both must agree — `summary` is the one-liner, `rows` fills the table on Visit Us |
| `maps.directions` | Google Maps search for Sadar Bazaar | Paste the shop's own Google Maps link |
| `maps.embed` | OpenStreetMap embed around Dausa | Narrow the `bbox` and move the `marker` to the exact shop coordinates |
| `social` | three entries with `url: ''` | Fill in a `url` and that icon becomes a live link; leave it empty and the icon renders inert rather than linking somewhere you don't own |

Nothing else in the codebase hard-codes a phone number or an address. `index.html` is the one
exception and is covered in section 5.

**Note on the gold-rate strip.** An earlier version of the site carried a "rate today" strip in
the announcement bar showing indicative 22K / 24K / silver rates. It was removed along with all
other pricing, and its component and CSS were deleted. If you ever want it back, ask for the
`GoldRateStrip` component to be rebuilt — it needs a `rates` object on `store.js` and a
`<GoldRateStrip />` inside `AnnouncementBar.jsx`.

---

## 3. Products

### `src/data/products.js`

`PRODUCTS` is one array. To add a piece, copy an existing object and change the fields:

```js
{
  id: 'rajwada-polki-choker',   // used in the URL as ?product=rajwada-polki-choker. Unique.
  name: 'Rajwada Polki Choker',
  cats: ['bridal', 'kundan'],   // one or more ids from CATEGORIES
  badge: 'Best seller',         // 'New' | 'Best seller' | 'Made to order' | null
  image: 'product-....jpg',     // a file in public/images/
  alt: 'A kundan and polki choker set in gold...',   // describe the piece, never "product image"
  gallery: [...],               // optional — 4 file names. Omit it and the site builds a
                                // gallery from the piece plus three category shots.
  blurb: 'One line for listings.',
  description: 'Two or three sentences for the quick view.',
  purity: '22K · 916 BIS hallmarked',
  weight: '48.200 g gross',
  stone: 'Uncut polki (natural), freshwater pearls',
  variants: ['14 in', '15 in', '16 in'],
  variantLabel: 'Neck length',
  added: '2026-09-14',          // drives the "Newest first" sort
  featured: 1,                  // drives the "Featured" sort — lower comes first
}
```

There is no `price` field — the site shows no prices. Deleting a product is safe — the catalogue, the home rails, the category counts
and the "you may also like" strip all read from this one array.

`CATEGORIES` and `SORTS` in the same file drive the filter chips and the sort dropdown. `SORTS`
offers Featured and Newest first only; sorting by price was removed with the prices.

---

## 4. Photography

All images live in **`public/images/`** and are referenced by file name only, so you can replace
a photograph without touching code or rebuilding imports. Keep the file name the same and the
site picks up the new picture.

### Brand assets — supplied by the client, do not regenerate

`logo.png`, `monogram.png`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`.

### Real photographs (6 originals)

The image-generation quota for this account is exhausted, so only six real photographs exist.
They are upscaled, graded and grained, and used at full size and in crops across 20 files:

| Original | Used as |
|---|---|
| gold necklaces + bangles on silk | `hero-bridal.jpg`, `craft-goldsmith.jpg`, `editorial-bride-neckline.jpg`, `journal-hallmark.jpg` |
| kundan/pearl choker on velvet | `product-rajwada-polki-choker*.jpg` (4 gallery framings), `about-heritage.jpg`, `journal-polki-care.jpg` |
| stack of gold bangles on silk | `cat-gold.jpg`, `heritage-dausa.jpg` |
| bridal kundan set with jhumkas | `cat-bridal.jpg`, `editorial-bride-hands.jpg`, `journal-bridal-edit.jpg` |
| **plain gold bangle pair on silk** | `product-kanchan-bangle-pair.jpg` |
| **mangalsutra on silk** | `product-amrit-mangalsutra.jpg` |

### Placeholders — 17 files, replace before launch

Everything else is a **catalogue plate**: a gold rendering of the piece composited onto a real
silk ground cut from the hero photograph, with the same light direction, contact shadow,
depth-of-field falloff and film grain as the photographs, so the grid reads as one shoot. They
are deliberate and consistent, but they are **not photographs of real stock**:

```
cat-diamond.jpg  cat-kundan.jpg  cat-silver.jpg  cat-temple.jpg
store-showroom.jpg
product-bagru-gold-chain.jpg        product-chandni-silver-payal.jpg
product-dausa-navratna-ring.jpg     product-dausa-temple-jhumka.jpg
product-gulab-gold-studs.jpg        product-meera-solitaire-ring.jpg
product-mohini-kada.jpg             product-nathdwara-nose-ring.jpg
product-pushkar-pearl-bracelet.jpg  product-rajwada-kundan-tikka.jpg
product-sanchi-diamond-pendant.jpg  product-sawai-temple-haar.jpg
```

`store-showroom.jpg` is an architectural plate of arched display niches, not a photograph of the
shop — swap it for a real showroom interior when you have one.

### Replacing a photograph

1. Shoot or crop to the right shape: products **square**, category tiles **3:4 portrait**, the
   hero **2:1 landscape**, the Visit Us image **16:9**.
2. Save as JPEG, 1000 px on the long edge is plenty. Keep each file under ~300 KB, the hero
   under ~600 KB.
3. Drop it into `public/images/` over the old file, keeping the name.
4. Update the `alt` text in `src/data/products.js` so it describes the new picture.
5. `npm run build`.

The "who you will meet" block on Visit Us currently shows jewellery and bench detail rather than
portraits, and says so in a visible note. Replace `FAMILY[].image` in `src/pages/Contact.jsx`
with real portraits and delete that note.

---

## 5. `index.html`

Vite's entry document holds everything that must exist before React boots:

- `<title>` and `<meta name="description">` — the defaults; each route then sets its own at runtime
- Open Graph and Twitter card tags — **change `https://kjdausa.com/` to the real domain**, in the
  `canonical` link, `og:url`, `og:image` and `twitter:image`
- favicon / apple-touch-icon links
- the Google Fonts link (Cormorant Garamond + Jost)
- **JSON-LD `JewelryStore` structured data** — name, address, telephone, email, opening hours and
  images. This duplicates `STORE`, because search engines need it in the HTML before any script
  runs. **Update it whenever you update `src/data/store.js`.**

---

## 6. Deploying `dist/`

```bash
npm run build
```

`dist/` is a self-contained folder. Upload its **contents** (not the folder itself) to the web
root:

- **cPanel / shared hosting** — upload everything in `dist/` into `public_html/`.
- **Netlify** — drag the `dist/` folder onto the Netlify drop page, or set build command
  `npm run build` and publish directory `dist`.
- **GitHub Pages** — push `dist/` to the `gh-pages` branch, or to `/docs` on `main`. It works in a
  sub-directory such as `username.github.io/kjdausa/` with no extra configuration.
- **A USB stick, or emailing the folder** — open `dist/index.html` by double-clicking it. It works.

Three settings make all of that work, and all three should be left alone:

- `base: './'` in `vite.config.js`, so every asset is referenced relatively.
- **`HashRouter`** in `src/App.jsx`, so routes look like `/#/collections`. A normal router would
  need server rewrite rules, and would 404 on a plain host and from `file://`.
- A small plugin in `vite.config.js` emits the bundle as one classic `<script defer>` rather than
  an ES module, because browsers refuse to load module scripts over `file://`.

---

## 7. Project layout

```
index.html                 Vite entry: head meta, fonts, JSON-LD
vite.config.js             base './', IIFE output, file:// compatibility plugin
public/images/             logo, icons and all photography
src/
  main.jsx  App.jsx        entry + HashRouter routes
  data/store.js            ← the STORE object: all contact details
  data/products.js         ← the PRODUCTS array: the whole catalogue
  context/                 WishlistContext (provider) + wishlist-context (the context object)
  hooks/                   useWishlist, useReveal, usePageMeta
  lib/asset.js             resolves public/images/ against Vite's base
  lib/opener.js            remembers which card opened the quick view, for focus return
  components/              Header, Footer, AnnouncementBar, Hero, PageHero,
                           TrustRow, SectionHeading, ProductCard, ProductRail, CategoryTiles,
                           SplitBlock, JournalStrip, Testimonials, VisitBand, Newsletter,
                           Accordion, QuickView, Icon, ArchDefs, RouteEffects, SkipLink
                           (each with a co-located ComponentName.css)
  pages/                   Home, Collections, Contact, NotFound
  styles/global.css        design tokens, reset, shared primitives
```

---

## 8. Things worth knowing

- **The two forms send nothing.** The newsletter sign-up and the appointment request validate in
  the browser and then say plainly that no server received the message, and to use WhatsApp or
  the phone instead. If you later add a form backend, that is the wording to change — in
  `src/components/Newsletter.jsx` and `src/pages/Contact.jsx`.
- **The wishlist** lives in `localStorage` under `kj.wishlist.v1`, on the visitor's device only.
  It never reaches the shop. The header heart links to `/#/collections?view=saved`.
- **The journal teasers** on the home page are not separate articles; they link to the matching
  sections of the same page (`#heritage`, `#craft`, `#values`).
- **Design tokens** — colours, type scale and spacing are custom properties on `:root` in
  `src/styles/global.css`. The gold is taken from the logo's own gradient. Note that `--gold`
  (`#C9962F`) is for rules, icons and large display type only; small gold text uses `--gold-ink`
  (`#8A6414`), which clears 4.5:1 on the ivory ground.
- **Motion** respects `prefers-reduced-motion: reduce` throughout.
- **No analytics, no trackers, no third-party JavaScript.** The only external requests are Google
  Fonts and the OpenStreetMap iframe on Visit Us.
- `node_modules/` and `dist/` are git-ignored.
