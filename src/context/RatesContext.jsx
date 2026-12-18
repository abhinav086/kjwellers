/* The day's metal rates, fetched once per page load from the backend/ API and
   shared by everything that shows them.

   If the API cannot be reached — it is not running, the static build was opened
   from a file, the shop has not deployed it yet — the status becomes
   'unavailable' and every rate display simply renders nothing. A customer must
   never see a broken rate board. */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getRates } from '../lib/api'
import { RatesContext } from './rates-context'

export function RatesProvider({ children }) {
  const [rates, setRates] = useState(null)
  const [status, setStatus] = useState('loading')

  /* `fresh` bypasses the API's 60-second cache header — used straight after an
     admin saves, so the new figures show immediately rather than a minute late. */
  const refresh = useCallback(async ({ fresh = false } = {}) => {
    try {
      const data = await getRates({ fresh })
      setRates(data)
      setStatus('ready')
      return data
    } catch {
      setStatus('unavailable')
      return null
    }
  }, [])

  useEffect(() => {
    async function load() {
      await refresh()
    }
    load()
  }, [refresh])

  const value = useMemo(() => ({ rates, status, refresh }), [rates, status, refresh])

  return <RatesContext.Provider value={value}>{children}</RatesContext.Provider>
}

