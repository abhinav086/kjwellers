/* The catalogue. One array, one place to edit.
   The site shows no prices: every piece is quoted by enquiry. Image file names
   are relative to public/images/ — swap a file there and the site picks it up. */

export const CATEGORIES = [
  { id: 'bridal', label: 'Bridal Sets', image: 'cat-bridal.jpg', alt: 'A bridal kundan choker with matching jhumka earrings laid on ivory silk' },
  { id: 'gold', label: 'Gold', image: 'cat-gold.jpg', alt: 'A stack of polished 22K gold bangles and a fine gold chain on cream silk' },
  { id: 'diamond', label: 'Diamond', image: 'cat-diamond.jpg', alt: 'An illustrated gold solitaire ring on a warm ivory ground' },
  { id: 'kundan', label: 'Kundan & Polki', image: 'cat-kundan.jpg', alt: 'An illustrated gold maang tikka on a warm ivory ground' },
  { id: 'silver', label: 'Silver', image: 'cat-silver.jpg', alt: 'An illustrated pair of silver payal anklets on a pale ivory ground' },
  { id: 'temple', label: 'Temple', image: 'cat-temple.jpg', alt: 'An illustrated antique-gold temple necklace on a warm ivory ground' },
]

/* A contextual second, third and fourth gallery frame per category, so every
   product page shows the piece plus how it is worn and how it is made. */
const CONTEXT_SHOTS = {
  bridal: ['editorial-bride-neckline.jpg', 'craft-goldsmith.jpg', 'about-heritage.jpg'],
  gold: ['heritage-dausa.jpg', 'craft-goldsmith.jpg', 'cat-gold.jpg'],
  diamond: ['editorial-bride-hands.jpg', 'craft-goldsmith.jpg', 'cat-diamond.jpg'],
  kundan: ['editorial-bride-neckline.jpg', 'craft-goldsmith.jpg', 'cat-kundan.jpg'],
  silver: ['heritage-dausa.jpg', 'craft-goldsmith.jpg', 'cat-silver.jpg'],
  temple: ['editorial-bride-hands.jpg', 'craft-goldsmith.jpg', 'cat-temple.jpg'],
}

const CONTEXT_ALT = {
  'editorial-bride-neckline.jpg': 'The piece styled at the neckline, photographed in warm daylight',
  'editorial-bride-hands.jpg': 'A detail of the set as it is worn, photographed in warm daylight',
  'craft-goldsmith.jpg': 'Close detail of the hand-finished granulation on a Khandelwal piece',
  'heritage-dausa.jpg': 'Finished gold pieces resting on silk in the Dausa workroom',
  'about-heritage.jpg': 'The matching bridal set photographed together',
  'cat-gold.jpg': 'Plain gold pieces from the same workshop',
  'cat-diamond.jpg': 'Other diamond pieces in the collection',
  'cat-kundan.jpg': 'Other kundan and polki pieces in the collection',
  'cat-silver.jpg': 'Other silver pieces in the collection',
  'cat-temple.jpg': 'Other temple jewellery in the collection',
}

const RAW = [
  {
    id: 'rajwada-polki-choker',
    name: 'Rajwada Polki Choker',
    cats: ['bridal', 'kundan'],
    badge: 'Best seller',
    image: 'product-rajwada-polki-choker.jpg',
    alt: 'A kundan and polki choker set in gold with a row of pearl drops, on ivory velvet',
    gallery: [
      'product-rajwada-polki-choker.jpg',
      'product-rajwada-polki-choker-b.jpg',
      'product-rajwada-polki-choker-c.jpg',
      'product-rajwada-polki-choker-d.jpg',
    ],
    blurb: 'Uncut polki set in 22K gold foil, finished with a row of freshwater pearls.',
    description:
      'The Rajwada is the piece our bridal customers come back for. Flat uncut polki stones are set by hand in 22K gold foil — the old Jaipur kundan method, where the stone sits in a cradle of pure gold rather than in claws. The lower row carries graded freshwater pearls, so the choker reads soft against the collarbone instead of stiff. It is made to sit high; a matching long haar can be commissioned to go with it.',
    purity: '22K · 916 BIS hallmarked',
    weight: '48.200 g gross',
    stone: 'Uncut polki (natural), freshwater pearls',
    variants: ['14 in', '15 in', '16 in'],
    variantLabel: 'Neck length',
    added: '2026-09-14',
    featured: 1,
  },
  {
    id: 'dausa-temple-jhumka',
    name: 'Dausa Temple Jhumka',
    cats: ['temple', 'bridal'],
    badge: null,
    image: 'product-dausa-temple-jhumka.jpg',
    alt: 'A pair of domed temple jhumka earrings in antique gold with a beaded fringe',
    blurb: 'Domed jhumkas with a hand-set bead fringe and a flower stud top.',
    description:
      'A temple jhumka in the South Indian manner, made in our own workroom. The dome is raised from a single sheet rather than cast, which keeps it light enough to wear through a long evening, and the fringe is strung bead by bead so it moves. The stud sits flat behind the lobe; a screw back is fitted as standard.',
    purity: '22K · 916 BIS hallmarked',
    weight: '18.640 g gross (pair)',
    stone: 'None — plain antique gold finish',
    variants: ['Screw back', 'Push back'],
    variantLabel: 'Fitting',
    added: '2026-08-02',
    featured: 4,
  },
  {
    id: 'kanchan-bangle-pair',
    name: 'Kanchan 22K Bangle Pair',
    cats: ['gold', 'bridal'],
    badge: 'Best seller',
    image: 'product-kanchan-bangle-pair.jpg',
    alt: 'A pair of plain polished 22K gold bangles with a fine milled edge',
    blurb: 'Plain polished bangles with a milled edge — the everyday pair.',
    description:
      'The pair most families in Dausa buy first. Plain 22K, polished rather than textured, with a fine milled edge that hides the small scratches daily wear puts on gold. Sized to slip over the knuckle without a screw, so there is nothing to lose. Weight is given per pair and the making charge is quoted openly before you commit.',
    purity: '22K · 916 BIS hallmarked',
    weight: '41.900 g gross (pair)',
    stone: 'None',
    variants: ['2.4 in', '2.6 in', '2.8 in'],
    variantLabel: 'Bangle size',
    added: '2026-07-21',
    featured: 2,
  },
  {
    id: 'meera-solitaire-ring',
    name: 'Meera Solitaire Ring',
    cats: ['diamond'],
    badge: 'New',
    image: 'product-meera-solitaire-ring.jpg',
    alt: 'A gold solitaire ring with a single brilliant-cut diamond in a raised setting',
    blurb: 'A single IGI-certified brilliant in a raised six-claw setting.',
    description:
      'One stone, lifted clear of the band so light reaches it from underneath. The brilliant is IGI certified and the certificate travels with the ring; grade and carat are stated on the invoice, never rounded up. The shank is 18K for strength — a solitaire in 22K wears out of round within a few years, and we would rather tell you that than sell you one.',
    purity: '18K white and yellow gold',
    weight: '3.410 g gross',
    stone: '0.52 ct brilliant, VS1, F colour — IGI certified',
    variants: ['11', '12', '13', '14', '15'],
    variantLabel: 'Ring size',
    added: '2026-10-28',
    featured: 3,
  },
  {
    id: 'amrit-mangalsutra',
    name: 'Amrit Mangalsutra',
    cats: ['gold', 'bridal'],
    badge: null,
    image: 'product-amrit-mangalsutra.jpg',
    alt: 'A two-strand mangalsutra with black beads and a flower pendant in gold',
    blurb: 'Two strands of black beads with a lotus pendant in 22K.',
    description:
      'A short mangalsutra, cut to 18 inches so it sits above the neckline of most blouses. The beads are strung on gold-plated wire with a hidden gold clasp rather than a thread, which is the repair we are asked for most often. The lotus pendant is hollow-formed to keep it light.',
    purity: '22K · 916 BIS hallmarked',
    weight: '12.800 g gross',
    stone: 'Black glass beads, traditional',
    variants: ['18 in', '24 in', '30 in'],
    variantLabel: 'Chain length',
    added: '2026-06-30',
    featured: 7,
  },
  {
    id: 'sanchi-diamond-pendant',
    name: 'Sanchi Diamond Pendant',
    cats: ['diamond'],
    badge: null,
    image: 'product-sanchi-diamond-pendant.jpg',
    alt: 'A circular gold pendant set with small diamonds on a fine chain',
    blurb: 'A pavé-set medallion on a fine 18-inch cable chain.',
    description:
      'Thirty-four small brilliants set flush into a 18K medallion, so there is nothing to catch on a dupatta. It is the piece we suggest for a first diamond purchase — the stones are small enough that the price stays sensible, and close-set stones read brighter than one middling solitaire. Chain included.',
    purity: '18K yellow gold',
    weight: '4.960 g gross',
    stone: '34 brilliants, 0.41 ct total, SI clarity',
    variants: ['16 in', '18 in'],
    variantLabel: 'Chain length',
    added: '2026-09-02',
    featured: 8,
  },
  {
    id: 'chandni-silver-payal',
    name: 'Chandni Silver Payal',
    cats: ['silver'],
    badge: 'New',
    image: 'product-chandni-silver-payal.jpg',
    alt: 'A pair of sterling silver payal anklets with a scalloped bead edge',
    blurb: 'Sterling payal with a scalloped edge and a soft ghungroo chime.',
    description:
      'Payal in 92.5 sterling, with a scalloped edge and small ghungroo set close so the sound is a murmur rather than a jangle. Finished bright and sealed with a thin lacquer; a free re-polish is included whenever the shine dulls. Sold as a pair.',
    purity: '92.5 sterling silver',
    weight: '58.300 g (pair)',
    stone: 'None',
    variants: ['9.5 in', '10 in', '10.5 in'],
    variantLabel: 'Anklet size',
    added: '2026-10-11',
    featured: 11,
  },
  {
    id: 'rajwada-kundan-tikka',
    name: 'Rajwada Kundan Maang Tikka',
    cats: ['kundan', 'bridal'],
    badge: null,
    image: 'product-rajwada-kundan-tikka.jpg',
    alt: 'A kundan maang tikka with a round medallion, bead edge and a teardrop below',
    blurb: 'The matching tikka to the Rajwada — kundan medallion, pearl edge.',
    description:
      'Cut to go with the Rajwada choker, and sold on its own just as often. The medallion is kundan-set, the drop is faceted so it catches light as the head moves, and the chain is long enough to pin back without pulling. Brides tell us the hook matters more than the stones; ours is a flat hook that does not slide.',
    purity: '22K · 916 BIS hallmarked',
    weight: '14.750 g gross',
    stone: 'Uncut kundan, freshwater pearls',
    variants: ['Single chain', 'Triple chain'],
    variantLabel: 'Chain style',
    added: '2026-08-19',
    featured: 6,
  },
  {
    id: 'gulab-gold-studs',
    name: 'Gulab Gold Studs',
    cats: ['gold'],
    badge: null,
    image: 'product-gulab-gold-studs.jpg',
    alt: 'A pair of small rosette gold stud earrings with a beaded rim',
    blurb: 'Small rosette studs — the pair you never take off.',
    description:
      'A rosette the size of a shirt button, with a beaded rim that keeps the shape crisp after years of wear. Light enough for a child\'s first gold, plain enough for the office. We make these in batches each month and keep a few pairs in the counter at all times.',
    purity: '22K · 916 BIS hallmarked',
    weight: '4.120 g gross (pair)',
    stone: 'None',
    variants: ['Screw back', 'Push back'],
    variantLabel: 'Fitting',
    added: '2026-05-16',
    featured: 12,
  },
  {
    id: 'dausa-navratna-ring',
    name: 'Dausa Navratna Ring',
    cats: ['gold', 'diamond'],
    badge: null,
    image: 'product-dausa-navratna-ring.jpg',
    alt: 'A gold navratna ring with nine coloured stones set around a central stone',
    blurb: 'Nine stones in their prescribed order, set in 22K.',
    description:
      'Navratna is set to a rule, not to taste — ruby at the centre and the other eight in their fixed positions around it. We source each stone separately and will show you the parcels before setting. If you are buying for a jyotish recommendation, bring the chart; we will check the stone weights against it rather than guess.',
    purity: '22K · 916 BIS hallmarked',
    weight: '9.880 g gross',
    stone: 'Nine natural stones, navratna order',
    variants: ['12', '14', '16', '18', '20'],
    variantLabel: 'Ring size',
    added: '2026-07-05',
    featured: 9,
  },
  {
    id: 'bagru-gold-chain',
    name: 'Bagru Gold Chain',
    cats: ['gold'],
    badge: null,
    image: 'product-bagru-gold-chain.jpg',
    alt: 'A flat woven gold chain curved on a soft cream ground',
    blurb: 'A flat woven link that lies against the skin and does not twist.',
    description:
      'Woven rather than cast, so the chain is flexible along its length and stays flat instead of rolling over. A 20-inch length suits most men; 22 inches if it is to be worn over a kurta. The clasp is a box clasp with a safety catch — more fiddly than a spring ring, and far harder to lose.',
    purity: '22K · 916 BIS hallmarked',
    weight: '24.300 g gross',
    stone: 'None',
    variants: ['18 in', '20 in', '22 in', '24 in'],
    variantLabel: 'Chain length',
    added: '2026-04-27',
    featured: 10,
  },
  {
    id: 'sawai-temple-haar',
    name: 'Sawai Temple Haar',
    cats: ['temple', 'bridal'],
    badge: 'Made to order',
    image: 'product-sawai-temple-haar.jpg',
    alt: 'A long double-strand temple haar with a central medallion in antique gold',
    blurb: 'A long double-strand haar, made to order over eight to ten weeks.',
    description:
      'Our largest commission piece. Two graded strands drop to a hand-chased central medallion; every bead is formed, filled and finished in the workroom behind the shop. Because the gold weight is set by the bride\'s height and the final rate on the day of making, this one is quoted rather than priced. Allow eight to ten weeks, and longer in the wedding season.',
    purity: '22K · 916 BIS hallmarked',
    weight: 'Approx. 120–160 g, quoted on commission',
    stone: 'Optional kundan or ruby centre',
    variants: ['Short haar', 'Long rani haar'],
    variantLabel: 'Length',
    added: '2026-10-02',
    featured: 5,
  },
  {
    id: 'mohini-kada',
    name: 'Mohini Gold Kada',
    cats: ['gold'],
    badge: null,
    image: 'product-mohini-kada.jpg',
    alt: 'A broad gold kada bangle with a milled and beaded outer edge',
    blurb: 'A broad single kada, hollow-formed and filled for strength.',
    description:
      'Worn on its own rather than in a stack. The band is broad but hollow-formed and lac-filled, which is how a kada this wide stays wearable — a solid one at the same width would be twice the weight and twice the price. The outer edge is beaded by hand, one bead at a time.',
    purity: '22K · 916 BIS hallmarked',
    weight: '32.100 g gross',
    stone: 'None',
    variants: ['2.4 in', '2.6 in', '2.8 in'],
    variantLabel: 'Kada size',
    added: '2026-06-08',
    featured: 13,
  },
  {
    id: 'nathdwara-nose-ring',
    name: 'Nathdwara Nath',
    cats: ['kundan', 'bridal'],
    badge: 'New',
    image: 'product-nathdwara-nose-ring.jpg',
    alt: 'A gold bridal nath with a beaded hoop, rosette and a fine support chain',
    blurb: 'A bridal nath with a beaded hoop and a support chain for the hair.',
    description:
      'The Rajasthani bridal nath, scaled down from the enormous ones in the old photographs to something a bride can actually wear through a ceremony. The hoop is beaded along its lower half, the rosette covers the piercing, and a fine chain takes the weight back to a hair pin.',
    purity: '22K · 916 BIS hallmarked',
    weight: '5.640 g gross',
    stone: 'Kundan centre, seed pearls',
    variants: ['Small hoop', 'Large hoop'],
    variantLabel: 'Hoop size',
    added: '2026-10-21',
    featured: 14,
  },
  {
    id: 'pushkar-pearl-bracelet',
    name: 'Pushkar Pearl Bracelet',
    cats: ['silver'],
    badge: null,
    image: 'product-pushkar-pearl-bracelet.jpg',
    alt: 'A sterling silver bracelet with a beaded outer rim on a pale ground',
    blurb: 'Sterling bracelet with a beaded rim and a hidden box clasp.',
    description:
      'An everyday bracelet in 92.5 sterling with a beaded outer rim, finished bright. The clasp is a hidden box clasp so the line of the bracelet is unbroken. It is the gift we sell most at Teej and Rakhi, and it takes an engraving on the inner face at no extra charge.',
    purity: '92.5 sterling silver',
    weight: '21.700 g',
    stone: 'None',
    variants: ['6.5 in', '7 in', '7.5 in'],
    variantLabel: 'Wrist size',
    added: '2026-05-02',
    featured: 15,
  },
]

/* Fill in each product's gallery from its primary category where the piece has
   not been photographed from four angles yet. */
export const PRODUCTS = RAW.map((p) => {
  const context = CONTEXT_SHOTS[p.cats[0]] || CONTEXT_SHOTS.gold
  const gallery = p.gallery || [p.image, ...context]
  return {
    ...p,
    gallery: gallery.map((file, i) => ({
      file,
      alt: i === 0 ? p.alt : CONTEXT_ALT[file] || p.alt,
    })),
  }
})

export const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest first' },
]

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || null
}

export function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id)
  return c ? c.label : id
}

export function countInCategory(id) {
  return PRODUCTS.filter((p) => p.cats.includes(id)).length
}

/** Other pieces that share a category — never the piece itself. */
export function relatedTo(product, limit = 8) {
  if (!product) return PRODUCTS.slice(0, limit)
  const scored = PRODUCTS.filter((p) => p.id !== product.id).map((p) => ({
    p,
    score: p.cats.filter((c) => product.cats.includes(c)).length,
  }))
  scored.sort((a, b) => b.score - a.score || a.p.featured - b.p.featured)
  return scored.slice(0, limit).map((s) => s.p)
}
