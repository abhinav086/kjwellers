import { useId, useState } from 'react'
import Icon from './Icon'
import './Newsletter.css'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* A static form. Nothing is transmitted — the confirmation says so plainly
   rather than pretending a server received it. */
export default function Newsletter() {
  const emailId = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    const value = email.trim()
    if (!value) {
      setError('Please enter an email address.')
      setDone(false)
      return
    }
    if (!EMAIL.test(value)) {
      setError('That does not look like an email address.')
      setDone(false)
      return
    }
    setError('')
    setDone(true)
    setEmail('')
  }

  return (
    <section className="band-dark section news-band" aria-labelledby="news-title">
      <div className="wrap news">
        <div data-reveal>
          <p className="micro micro--pale">The letter</p>
          <h2 className="h2" id="news-title">
            New pieces, twice a season
          </h2>
          <p className="lead news__lead">
            A short note when a bridal commission comes out of the workroom, and a word before the
            wedding season when the order book fills. Nothing else.
          </p>
        </div>

        <div data-reveal>
          <form className="news__form" onSubmit={onSubmit} noValidate>
            <label className="field" htmlFor={emailId}>
              <span>Your email</span>
              <input
                className="input"
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? `${emailId}-err` : undefined}
              />
              {error ? (
                <span className="err" id={`${emailId}-err`}>
                  {error}
                </span>
              ) : null}
            </label>
            <button className="btn btn--onDark news__submit" type="submit">
              Sign up
            </button>
          </form>

          <p className="form-note news__note">
            We read every reply. Your address stays with us and never goes to anyone else.
          </p>

          <div className="form-ok" role="status" hidden={!done}>
            <Icon name="check" />
            <span>
              <b>Saved on this device.</b>
              <span>
                This site has no server, so nothing was sent. Message us on WhatsApp or email us
                and we will add you to the list properly.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
