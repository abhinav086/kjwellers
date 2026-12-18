/* The day's metal rates, shared by everything on the site that shows them.

   Fetched from the backend API, so the shop changes a figure on the admin
   screen and the website follows — no rebuild, no deploy.

   src/data/rates.js is the fallback, compiled into the page. If the API is
   slow, down, or the build is opened straight from a file, the board shows
   those figures rather than disappearing: an empty rate board in a jeweller's
   window reads as broken, and a day-old indicative rate is better than none. */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { RATES } from '../data/rates'
import { getRates } from '../lib/api'
import { RatesContext } from './rates-context'

/* Live values win. Anything the public contract leaves out — jewellery
   gold_unit, which the WhatsApp bot does not receive — falls back to the local
   copy, so no figure on the board can appear without saying what it is a
   price for. */
function merge(live) {
  if (!live) return RATES
  return {
    ...RATES,
    ...live,
    jewellery: { ...RATES.jewellery, ...(live.jewellery || {}) },
    bullion: { ...RATES.bullion, ...(live.bullion || {}) },
  }
}

export function RatesProvider({ children }) {
  const [rates, setRates] = useState(RATES)
  const [live, setLive] = useState(false)

  /* `fresh` skips the API's 60-second cache header — used straight after an
     admin saves, so the new figures show at once rather than a minute later. */
  const refresh = useCallback(async ({ fresh = false } = {}) => {
    try {
      const merged = merge(await getRates({ fresh }))
      setRates(merged)
      setLive(true)
      return merged
    } catch {
      setLive(false)
      return null
    }
  }, [])

  useEffect(() => {
    async function load() {
      await refresh()
    }
    load()
  }, [refresh])

  /* Always 'ready': with a fallback there is never nothing to show. `live`
     says whether these came from the API or from the build. */
  const value = useMemo(
    () => ({ rates, status: 'ready', live, refresh }),
    [rates, live, refresh],
  )

  return <RatesContext.Provider value={value}>{children}</RatesContext.Provider>
}
