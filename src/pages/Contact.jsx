import { useId, useState } from 'react'
import Accordion from '../components/Accordion'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { CATEGORIES } from '../data/products'
import { STORE, waLink } from '../data/store'
import { img } from '../lib/asset'
import usePageMeta from '../hooks/usePageMeta'
import useReveal from '../hooks/useReveal'
import './Contact.css'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+\d][\d\s-]{7,16}$/

const FAQ = [
  {
    id: 'exchange',
    title: 'What is your exchange policy?',
    body: [
      'Any piece we made can be exchanged against its gold weight at the rate on the day you bring it in, for as long as you own it. Stones and making charges are assessed separately and we show you the arithmetic on the counter.',
      'Gold bought elsewhere is also accepted. It is weighed in front of you, tested on the touchstone or by XRF if you prefer, and a standard refining deduction applies because the metal has to be re-melted.',
    ],
  },
  {
    id: 'hallmark',
    title: 'Is everything hallmarked?',
    body: [
      'Every gold piece carries the BIS mark, the purity number (916 for 22K, 750 for 18K) and a six-digit HUID unique to that article. We have hallmarked voluntarily since 2011, nine years before it became compulsory.',
      'Silver is stamped 925. Hallmarking is not mandatory for silver in India, so we stamp and guarantee it ourselves.',
    ],
  },
  {
    id: 'custom',
    title: 'Do you take custom orders?',
    body: [
      'Most of what leaves the shop is made to order. Bring a photograph, a sketch, or an old family piece you would like reworked, and we will draw it, quote the gold weight and the making charge, and take a deposit only once you have agreed to both.',
      'Allow six to ten weeks for a full bridal commission, longer in the wedding season. We send photographs at the wax, setting and polish stages.',
    ],
  },
  {
    id: 'bridal',
    title: 'How does a bridal consultation work?',
    body: [
      'Set aside about ninety minutes and come on a weekday morning if you can — the shop is quietest then. Bring the lehenga colour or a swatch, and a photograph of the neckline.',
      'There is no charge and no obligation. We will show you what is in the counter, sketch what is not, and give you a written estimate to take away and think about.',
    ],
  },
  {
    id: 'online',
    title: 'Can I buy from this website?',
    body: [
      'No — and that is deliberate. A local jeweller prices against the gold rate on the day of making, so a fixed price on a web page would be wrong by the time you read it.',
      'Use the catalogue to find what you like, then message or call. We will reply with the day’s price, the making charge and a photograph of the actual piece.',
    ],
  },
]

/* Folded in from the old Our Story page: who is actually behind the counter. */
const FAMILY = [
  {
    id: 'suresh',
    name: 'Suresh Khandelwal',
    role: 'Second generation · the counter',
    text: 'Learned to solder before he learned to drive. Handles exchange, buy-back and anything that needs an argument settled with a scale.',
    image: 'heritage-dausa.jpg',
    alt: 'Finished gold bangles and a chain on cream silk, from the Dausa workroom',
  },
  {
    id: 'priya',
    name: 'Priya Khandelwal',
    role: 'Third generation · bridal & diamond',
    text: 'Trained in gemmology at Jaipur. Runs every bridal commission from first sketch to the photograph we send the week before the wedding.',
    image: 'editorial-bride-neckline.jpg',
    alt: 'A bridal set photographed at the neckline in warm daylight',
  },
  {
    id: 'bench',
    name: 'The workroom',
    role: 'Four karigars · behind the shop',
    text: 'Between them, ninety years at the bench. Three came to us as apprentices and never left; the fourth is Suresh’s own teacher, who still comes in on Thursdays.',
    image: 'craft-goldsmith.jpg',
    alt: 'Close detail of hand-finished granulation on a 22K gold piece',
  },
]

const todayIndex = () => (new Date().getDay() + 6) % 7 // Monday = 0

export default function Contact() {
  usePageMeta(
    `Visit us — ${STORE.name}, ${STORE.city}, ${STORE.region}`,
    `Find ${STORE.name} at ${STORE.address.street}, ${STORE.address.locality}, ${STORE.address.region} ${STORE.address.postalCode}. ${STORE.hours.summary}. Call, WhatsApp or book a bridal consultation.`,
  )
  useReveal()

  const formId = useId()
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    interest: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const today = todayIndex()

  function set(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[field]
        return next
      })
    }
  }

  function onSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Please tell us your name.'
    if (!values.phone.trim()) next.phone = 'A phone number lets us reply fastest.'
    else if (!PHONE.test(values.phone.trim())) next.phone = 'That does not look like a phone number.'
    if (values.email.trim() && !EMAIL.test(values.email.trim()))
      next.email = 'That does not look like an email address.'
    if (!values.message.trim()) next.message = 'Tell us a little about what you are looking for.'

    setErrors(next)
    if (Object.keys(next).length > 0) {
      setSent(false)
      const firstField = document.getElementById(`${formId}-${Object.keys(next)[0]}`)
      if (firstField) firstField.focus()
      return
    }
    setSent(true)
  }

  const err = (field) =>
    errors[field] ? (
      <span className="err" id={`${formId}-${field}-err`}>
        {errors[field]}
      </span>
    ) : null

  const describedBy = (field) => (errors[field] ? `${formId}-${field}-err` : undefined)

  return (
    <>
      <PageHero
        label="Visit us"
        title={`Sadar Bazaar, ${STORE.city}`}
        lead={`Opposite the old grain market, three rooms deep. ${STORE.hours.summary}.`}
        crumbs={[{ label: 'Visit us' }]}
      />

      <section className="contact-hero">
        <img
          src={img('store-showroom.jpg')}
          alt="An illustrated plate of the arched display niches in the Khandelwal Jewellers showroom"
          width="1600"
          height="900"
          decoding="async"
        />
      </section>

      <section className="section section--tight" aria-labelledby="reach-title">
        <div className="wrap">
          <h2 className="vh" id="reach-title">
            How to reach us
          </h2>
          <ul className="contact-cards">
            <li data-reveal>
              <a className="ccard" href={STORE.phone.href}>
                <Icon name="phone" />
                <b>Call the store</b>
                <strong>{STORE.phone.display}</strong>
                <span>Quickest between 11 am and 7 pm. Suresh or Priya will answer.</span>
              </a>
            </li>
            <li data-reveal>
              <a
                className="ccard"
                href={waLink(`Namaste ${STORE.name}. I would like to ask about a piece.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" />
                <b>WhatsApp</b>
                <strong>{STORE.whatsapp.display}</strong>
                <span>Send a photograph of what you have in mind and we will quote you.</span>
              </a>
            </li>
            <li data-reveal>
              <a className="ccard" href={`mailto:${STORE.email}`}>
                <Icon name="mail" />
                <b>Email</b>
                <strong>{STORE.email}</strong>
                <span>Best for commissions, invoices and anything you need in writing.</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="section band-sand" aria-labelledby="where-title">
        <div className="wrap">
          <div className="where">
            <div data-reveal>
              <p className="micro">Where we are</p>
              <h2 className="h2" id="where-title">
                Find the counter
              </h2>
              <address className="where__address">
                {STORE.address.name}
                <br />
                {STORE.address.street}
                <br />
                {STORE.address.locality}, {STORE.address.region} {STORE.address.postalCode}
                <br />
                {STORE.address.country}
              </address>

              <h3 className="h3 where__sub">Opening hours</h3>
              <table className="hours">
                <tbody>
                  {STORE.hours.rows.map((row, i) => (
                    <tr key={row.day} className={i === today ? 'is-today' : undefined}>
                      <th scope="row">
                        {row.day}
                        {i === today ? <span className="vh"> (today)</span> : null}
                      </th>
                      <td>{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="note-strip where__note">
                <Icon name="clock" />
                <span>
                  Sundays are by appointment so the bridal room is yours alone. Message us and we
                  will open up.
                </span>
              </p>
            </div>

            <div className="map" data-reveal>
              <iframe
                title={`Map showing ${STORE.city}, ${STORE.region}`}
                src={STORE.maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map__bar">
                <address>{STORE.address.oneLine}</address>
                <a
                  className="btn btn--ghost"
                  href={STORE.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="pin" />
                  Get directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="family-title">
        <div className="wrap">
          <SectionHeading
            id="family-title"
            label="Meet the family"
            title="Who you will meet"
            note={`Three generations at the same bench in Sadar Bazaar, since ${STORE.established}.`}
          />
          <ul className="family">
            {FAMILY.map((person, i) => (
              <li className="person" key={person.id} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <span className="person__media">
                  <img
                    src={img(person.image)}
                    alt={person.alt}
                    width="900"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <h3 className="h3">{person.name}</h3>
                <p className="person__role">{person.role}</p>
                <p>{person.text}</p>
              </li>
            ))}
          </ul>
          <p className="note-strip family__note">
            <Icon name="info" />
            <span>
              Portraits of the family and the workroom are being photographed this season. The
              images above are of our own pieces and bench work in the meantime.
            </span>
          </p>
        </div>
      </section>

      <section className="section band-sand" aria-labelledby="form-title">
        <div className="wrap">
          <div className="appointment">
            <div className="appointment__intro" data-reveal>
              <p className="micro">Book a visit</p>
              <h2 className="h2" id="form-title">
                Tell us what you are looking for
              </h2>
              <p className="lead">
                Send this and we will reply with a time, or message us on WhatsApp if you would
                rather talk it through.
              </p>
              <p className="prose appointment__aside">
                Bridal consultations run about ninety minutes and are quietest on a weekday
                morning. There is no charge and no obligation.
              </p>
            </div>

            <form className="appointment__form" onSubmit={onSubmit} noValidate data-reveal>
              <div className="form-grid">
                <label className="field" htmlFor={`${formId}-name`}>
                  <span>Your name</span>
                  <input
                    className="input"
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={describedBy('name')}
                  />
                  {err('name')}
                </label>

                <label className="field" htmlFor={`${formId}-phone`}>
                  <span>Phone</span>
                  <input
                    className="input"
                    id={`${formId}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 ..."
                    value={values.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={describedBy('phone')}
                  />
                  {err('phone')}
                </label>

                <label className="field" htmlFor={`${formId}-email`}>
                  <span>Email (optional)</span>
                  <input
                    className="input"
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => set('email', e.target.value)}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={describedBy('email')}
                  />
                  {err('email')}
                </label>

                <label className="field" htmlFor={`${formId}-interest`}>
                  <span>What brings you in?</span>
                  <select
                    className="select"
                    id={`${formId}-interest`}
                    name="interest"
                    value={values.interest}
                    onChange={(e) => set('interest', e.target.value)}
                  >
                    <option value="">No particular category</option>
                    {CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.label}
                      </option>
                    ))}
                    <option value="exchange">Exchange or buy-back</option>
                    <option value="repair">Repair or re-polish</option>
                  </select>
                </label>

                <label className="field span-2" htmlFor={`${formId}-message`}>
                  <span>Your message</span>
                  <textarea
                    className="textarea"
                    id={`${formId}-message`}
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={describedBy('message')}
                  />
                  {err('message')}
                </label>
              </div>

              <div className="appointment__actions">
                <button className="btn btn--gold" type="submit">
                  Request an appointment
                </button>
                <a
                  className="btn btn--ghost"
                  href={waLink(`Namaste ${STORE.name}. I would like to book a visit.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" />
                  Or message us
                </a>
              </div>

              <p className="form-note">
                We only use what you send here to reply to you. Nothing is passed on to anyone.
              </p>

              <div className="form-ok" role="status" hidden={!sent}>
                <Icon name="check" />
                <span>
                  <b>Thank you, {values.name || 'ji'} — your details check out.</b>
                  <span>
                    This site is a static catalogue with no server behind it, so nothing has
                    actually been sent. Please WhatsApp or call us on {STORE.phone.display} and we
                    will book you straight in.
                  </span>
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section band-sand" id="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <SectionHeading
            id="faq-title"
            label="Questions"
            title="The things people ask at the counter"
          />
          <div className="faq">
            <Accordion items={FAQ} defaultOpen={['exchange']} />
          </div>
        </div>
      </section>
    </>
  )
}
