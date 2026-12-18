/* The shop's own screen: sign in, then set the day's gold and silver rates.
   Not a customer page — it talks to the backend/ rate-board API.

   One save feeds both: the website reads the same API, and the WhatsApp bot
   reads it too. */
import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import usePageMeta from '../hooks/usePageMeta'
import useRates from '../hooks/useRates'
import { ApiError, adminToken, API_URL, getRates, getRateSchema, loginAdmin, saveRates } from '../lib/api'
import { STORE } from '../data/store'
import './Admin.css'

const LABELS = {
  gold_22ct: '22ct gold',
  gold_18ct: '18ct gold',
  gold_14ct: '14ct gold',
  return_gold: 'Return gold',
  silver: 'Silver',
  gold_24ct_999: '24ct gold 999',
  gold_24ct_995: '24ct gold 995',
  silver_999: 'Silver 999',
  gold_unit: 'Gold unit',
  silver_unit: 'Silver unit',
}
const label = (key) => LABELS[key] || key.replace(/_/g, ' ')

const GROUPS = [
  { id: 'jewellery', title: 'Jewellery' },
  { id: 'bullion', title: 'Bullion' },
]

export default function Admin() {
  usePageMeta(
    `Rate board — ${STORE.name}`,
    'Staff only. Sign in to update the day’s gold and silver rates.',
  )

  const { refresh: refreshPublicRates } = useRates()

  const [token, setToken] = useState(() => adminToken.get())
  const [schema, setSchema] = useState(null)
  const [form, setForm] = useState(null)
  const [meta, setMeta] = useState(null)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [details, setDetails] = useState(null)
  const [saved, setSaved] = useState(false)

  const userRef = useRef(null)

  /* Keep this screen out of search results even if the site is crawled. */
  useEffect(() => {
    const tag = document.createElement('meta')
    tag.name = 'robots'
    tag.content = 'noindex, nofollow'
    document.head.appendChild(tag)
    return () => tag.remove()
  }, [])

  const signOut = useCallback(() => {
    adminToken.clear()
    setToken(null)
    setForm(null)
    setMeta(null)
    setPassword('')
  }, [])

  const load = useCallback(async () => {
    const [fields, rates] = await Promise.all([getRateSchema(), getRates()])
    setSchema(fields)
    setForm({
      date: rates.date || '',
      jewellery: { ...rates.jewellery },
      bullion: { ...rates.bullion },
    })
    setMeta({ updatedAt: rates.updatedAt, updatedBy: rates.updatedBy })
  }, [])

  /* Resume a session on reload; a stale token drops back to the sign-in form. */
  useEffect(() => {
    if (!token) return
    let cancelled = false
    async function resume() {
      try {
        await load()
      } catch (err) {
        if (cancelled) return
        if (err.status === 401) signOut()
        else setError(err.message)
      }
    }
    resume()
    return () => {
      cancelled = true
    }
  }, [token, load, signOut])

  useEffect(() => {
    if (!token) userRef.current?.focus()
  }, [token])

  async function onSignIn(event) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      const session = await loginAdmin(username.trim(), password)
      adminToken.set(session.token)
      setPassword('')
      setToken(session.token)
    } catch (err) {
      setError(err.message || 'Could not sign in.')
    } finally {
      setBusy(false)
    }
  }

  async function onSave(event) {
    event.preventDefault()
    setError(null)
    setDetails(null)
    setSaved(false)
    setBusy(true)
    try {
      const payload = {
        date: form.date.trim(),
        jewellery: { ...form.jewellery },
        bullion: { ...form.bullion },
      }
      for (const group of GROUPS) {
        for (const field of schema[group.id].numbers) {
          payload[group.id][field] = Number(payload[group.id][field])
        }
      }
      const result = await saveRates(payload)
      setMeta({ updatedAt: result.updatedAt, updatedBy: result.updatedBy })
      setSaved(true)
      /* Push the new figures into the board the customer sees straight away,
         rather than when the API's 60-second cache expires. */
      refreshPublicRates({ fresh: true })
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        signOut()
        setError('Your session expired — sign in again.')
      } else {
        setError(err.message || 'Could not save the rates.')
        setDetails(err.errors || null)
      }
    } finally {
      setBusy(false)
    }
  }

  const setField = (group, field, value) =>
    setForm((prev) => ({ ...prev, [group]: { ...prev[group], [field]: value } }))

  /* ------------------------------------------------------------- sign in -- */

  if (!token) {
    return (
      <>
        <PageHero
          label="Staff only"
          title="Rate board"
          lead="Sign in to set the day’s gold and silver rates. This screen is for the shop, not for customers."
          crumbs={[{ label: 'Rate board' }]}
        />
        <section className="section admin">
          <div className="wrap admin__narrow">
            <form className="admin__card" onSubmit={onSignIn}>
              <p className="admin__lock">
                <Icon name="lock" />
              </p>

              <label className="field" htmlFor="admin-user">
                <span>Username</span>
                <input
                  id="admin-user"
                  ref={userRef}
                  className="input"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </label>

              <label className="field" htmlFor="admin-pass">
                <span>Password</span>
                <input
                  id="admin-pass"
                  className="input"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>

              {error ? (
                <p className="admin__msg admin__msg--bad" role="alert">
                  {error}
                </p>
              ) : null}

              <button className="btn btn--wide" type="submit" disabled={busy}>
                {busy ? 'Signing in…' : 'Sign in'}
              </button>

              <p className="admin__hint">Rates server: {API_URL}</p>
            </form>
          </div>
        </section>
      </>
    )
  }

  /* -------------------------------------------------------------- board --- */

  return (
    <>
      <PageHero
        label="Staff only"
        title="Rate board"
        lead="Change the figures and save. The rates go live immediately."
        crumbs={[{ label: 'Rate board' }]}
      />

      <section className="section admin">
        <div className="wrap">
          <div className="admin__bar">
            <p className="admin__meta">
              {meta?.updatedAt
                ? `Last updated ${new Date(meta.updatedAt).toLocaleString('en-IN')}${
                    meta.updatedBy ? ` by ${meta.updatedBy}` : ''
                  }`
                : ''}
            </p>
            <button className="btn btn--ghost" type="button" onClick={signOut}>
              Sign out
            </button>
          </div>

          {!form || !schema ? (
            <p className="admin__meta">Loading the board…</p>
          ) : (
            <form onSubmit={onSave}>
              <div className="admin__card">
                <h2 className="admin__h">Date on the board</h2>
                <label className="field admin__date" htmlFor="rate-date">
                  <span>Date (dd/mm/yyyy)</span>
                  <input
                    id="rate-date"
                    className="input"
                    inputMode="numeric"
                    pattern="\d{2}/\d{2}/\d{4}"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </label>
              </div>

              {GROUPS.map((group) => (
                <div className="admin__card" key={group.id}>
                  <h2 className="admin__h">{group.title}</h2>
                  <div className="admin__grid">
                    {schema[group.id].numbers.map((field) => (
                      <label className="field" key={field} htmlFor={`${group.id}-${field}`}>
                        <span>{label(field)}</span>
                        <input
                          id={`${group.id}-${field}`}
                          className="input"
                          type="number"
                          step="0.01"
                          min="1"
                          value={form[group.id][field] ?? ''}
                          onChange={(e) => setField(group.id, field, e.target.value)}
                          required
                        />
                      </label>
                    ))}

                    {Object.entries(schema[group.id].units).map(([field, choices]) => (
                      <label className="field" key={field} htmlFor={`${group.id}-${field}`}>
                        <span>{label(field)}</span>
                        <select
                          id={`${group.id}-${field}`}
                          className="select"
                          value={form[group.id][field] ?? choices[0]}
                          onChange={(e) => setField(group.id, field, e.target.value)}
                        >
                          {choices.map((choice) => (
                            <option key={choice} value={choice}>
                              {choice}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {error ? (
                <p className="admin__msg admin__msg--bad" role="alert">
                  {error}
                  {details?.length ? (
                    <span className="admin__errs">
                      {details.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </span>
                  ) : null}
                </p>
              ) : null}

              {saved ? (
                <p className="admin__msg admin__msg--ok" role="status">
                  <Icon name="check" /> Rates saved. The website and the WhatsApp bot
                  now show these figures.
                </p>
              ) : null}

              <div className="admin__actions">
                <button className="btn" type="submit" disabled={busy}>
                  {busy ? 'Saving…' : 'Update rates'}
                </button>
                <button
                  className="btn btn--ghost"
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setError(null)
                    setSaved(false)
                    load().catch((err) => setError(err.message))
                  }}
                >
                  Discard changes
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
