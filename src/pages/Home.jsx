import { Link } from 'react-router-dom'
import CategoryTiles from '../components/CategoryTiles'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import JournalStrip from '../components/JournalStrip'
import Newsletter from '../components/Newsletter'
import ProductCard from '../components/ProductCard'
import ProductRail from '../components/ProductRail'
import RateBoard from '../components/RateBoard'
import SectionHeading from '../components/SectionHeading'
import SplitBlock from '../components/SplitBlock'
import Testimonials from '../components/Testimonials'
import TrustRow from '../components/TrustRow'
import VisitBand from '../components/VisitBand'
import { PRODUCTS } from '../data/products'
import { STORE } from '../data/store'
import usePageMeta from '../hooks/usePageMeta'
import useReveal from '../hooks/useReveal'
import './Home.css'

const TIMELINE = [
  {
    id: '1982',
    year: '1982',
    title: 'One counter in Sadar Bazaar',
    text: 'Shri Ramesh Khandelwal takes a six-foot counter opposite the old grain market, with one apprentice, a charcoal brazier and a set of files inherited from his father-in-law. He sells what he makes and nothing else — a rule the shop has never broken.',
  },
  {
    id: '1996',
    year: '1996',
    title: 'The workroom goes behind the shop',
    text: 'The family buys the two rooms behind the counter and moves the bench in. Customers can watch a piece being filed while they drink their tea, which turns out to be the only marketing the shop has ever needed.',
  },
  {
    id: '2011',
    year: '2011',
    title: 'Hallmarking, before it was compulsory',
    text: 'Suresh Khandelwal takes over the counter and sends every gold piece for BIS assay nine years before the law requires it. The shop absorbs the cost and keeps the price the same.',
  },
  {
    id: 'today',
    year: 'Today',
    title: 'Three generations at the same bench',
    text: 'Priya Khandelwal runs the bridal commissions and the diamond counter. The workroom is still two rooms deep, the brazier is now a torch, and the rule about selling only what we make still stands.',
  },
]

const VALUES = [
  {
    id: 'purity',
    icon: 'hallmark',
    title: 'Purity, in writing',
    text: 'Every gold piece carries the BIS mark, the 916 stamp and a six-digit HUID. If a piece is 18K we say 18K, and we tell you why that is the right choice for a solitaire.',
  },
  {
    id: 'making',
    icon: 'scale',
    title: 'Fair making charges',
    text: 'Quoted per gram and written on the estimate before you agree. No blanket percentage, no wastage padded into the weight, no surprise at the till.',
  },
  {
    id: 'exchange',
    icon: 'exchange',
    title: 'Lifetime exchange',
    text: 'Anything we made can be exchanged against its gold weight at the day’s rate, for as long as you own it. Polishing and re-stringing are free, for life.',
  },
  {
    id: 'trust',
    icon: 'sparkle',
    title: 'Weighed in front of you',
    text: 'Your old gold is weighed on the counter scale where you can see the display. There is no back room and never has been.',
  },
]

export default function Home() {
  usePageMeta(
    `${STORE.name}, ${STORE.city} — Gold, Diamond & Bridal Jewellery`,
    `A family jewellery house in Sadar Bazaar, ${STORE.city} since ${STORE.established}. BIS hallmarked 916 gold, certified diamonds, kundan, polki and temple jewellery. Browse the catalogue and enquire on WhatsApp.`,
  )
  useReveal()

  const trending = [...PRODUCTS].sort((a, b) => a.featured - b.featured).slice(0, 8)
  const newest = [...PRODUCTS]
    .sort((a, b) => new Date(b.added) - new Date(a.added))
    .slice(0, 8)

  return (
    <>
      <Hero />
      <TrustRow />
      <RateBoard />

      <ProductRail
        id="trending-title"
        label="Trending this season"
        title="What Dausa is wearing"
        products={trending}
      >
        <Link className="ulink rail__all" to="/collections">
          View all
        </Link>
      </ProductRail>

      <section className="section section--tight" aria-labelledby="cats-title">
        <div className="wrap">
          <SectionHeading
            id="cats-title"
            label="Shop by category"
            title="Six ways into the collection"
            note="From a first pair of studs to a full bridal set — each one made, hallmarked and repaired under the same roof."
          />
          <CategoryTiles />
        </div>
      </section>

      {/* ---------------- our story, folded in from the old About page ---- */}
      <section className="section band-sand" id="heritage" aria-labelledby="heritage-title">
        <div className="wrap">
          <SplitBlock
            image="heritage-dausa.jpg"
            alt="Finished 22K gold bangles and a chain resting on cream silk in the Dausa workroom"
            arch
            tag={STORE.signature}
          >
            <p className="micro">Three generations</p>
            <h2 className="h2" id="heritage-title">
              The same bench, since {STORE.established}
            </h2>
            <p className="lead">
              {STORE.name} has sold only what it makes since {STORE.established}. It sounds like a
              slogan; it is actually a constraint, and it is why the shop is small and the order
              book is long.
            </p>
            <p className="prose">
              Buying finished stock from Mumbai would double what we could put in the window
              tomorrow. It would also mean we could not tell you the gold weight before the stones
              went in, could not quote a making charge per gram, and could not take the piece back
              for a free polish in twenty years&rsquo; time. So we do not do it.
            </p>
            <p className="prose">
              Everything in the catalogue was drawn, cast, filed and polished in the workroom
              behind the shop, by four karigars who have between them ninety years at the bench.
            </p>
          </SplitBlock>

          <div className="timeline-layout">
            <SectionHeading
              id="timeline-title"
              label={`${STORE.established} to today`}
              title="How the shop grew"
              note="Four moments that still decide how the counter runs."
            />
            <ol className="timeline" aria-labelledby="timeline-title">
              {TIMELINE.map((entry, i) => (
                <li className="tl" key={entry.id} data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <p className="tl__year">{entry.year}</p>
                  <h3 className="h3">{entry.title}</h3>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="band-dark section pullquote-band">
        <div className="wrap">
          <figure className="pullquote" data-reveal>
            <blockquote>
              <p>
                A customer can forget what a piece cost. Nobody forgets being shortchanged on the
                scale.
              </p>
            </blockquote>
            <figcaption>Shri Ramesh Khandelwal · founder, {STORE.established}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="craft" aria-labelledby="craft-title">
        <div className="wrap">
          <SplitBlock
            image="craft-goldsmith.jpg"
            alt="Macro detail of hand-finished gold granulation on a Khandelwal piece"
            width="1400"
            height="1050"
            flip
            tag="Granulation, finished by hand"
          >
            <p className="micro">At the bench</p>
            <h2 className="h2" id="craft-title">
              Where the work actually happens
            </h2>
            <p className="lead">
              Granulation, kundan setting and filigree are hand skills. There is no machine for
              them, and there is no hiding a bad one.
            </p>
            <p className="prose">
              A kundan setter works pure gold foil around an uncut stone with a thin steel rod,
              one press at a time, until the stone cannot move. It takes a morning to set a dozen
              stones properly and an hour to set them badly. The difference does not show on the
              day you buy — it shows five years later, when the badly set ones have gone grey and
              started to rattle.
            </p>
            <p className="prose">
              This is also why we ask you to keep polki away from water and ultrasonic cleaners.
              The foil is what makes the stone bright, and water lifts it.
            </p>
          </SplitBlock>
        </div>
      </section>

      <section className="section band-sand" id="values" aria-labelledby="values-title">
        <div className="wrap">
          <SectionHeading
            id="values-title"
            label="What we promise"
            title="Four things we will not bend on"
          />
          <ul className="values">
            {VALUES.map((value, i) => (
              <li className="value" key={value.id} data-reveal style={{ '--d': `${i * 70}ms` }}>
                <Icon name={value.icon} />
                <h3 className="h3">{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- back to the counter ----------------------------- */}
      <section className="section" aria-labelledby="newest-title">
        <div className="wrap">
          <SectionHeading
            id="newest-title"
            label="Newest in the counter"
            title="Fresh from the workroom"
          >
            <Link className="btn btn--ghost" to="/collections">
              Browse all {PRODUCTS.length} pieces
            </Link>
          </SectionHeading>

          <ul className="grid-products grid-products--stagger">
            {newest.map((product, i) => (
              <li key={product.id} style={{ '--d': `${Math.min(i, 7) * 60}ms` }}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight journal-section" aria-labelledby="journal-title">
        <div className="wrap">
          <SectionHeading
            id="journal-title"
            label="From the journal"
            title="Things worth knowing before you buy"
          />
          <JournalStrip />
        </div>
      </section>

      <section className="section section--tight quotes-section" aria-labelledby="quotes-title">
        <div className="wrap">
          <SectionHeading
            id="quotes-title"
            label="In their words"
            title="Families who keep coming back"
          />
          <Testimonials />
          <p className="ribbon home__ribbon">
            <span>
              <Icon name="hallmark" /> BIS Hallmarked
            </span>
            <span>Certified diamonds</span>
            <span>Lifetime exchange</span>
            <span>{STORE.signature}</span>
          </p>
        </div>
      </section>

      <VisitBand />
      <Newsletter />
    </>
  )
}
