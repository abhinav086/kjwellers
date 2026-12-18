/* The day's metal rates, shared by everything on the site that shows them.

   These come straight from src/data/rates.js — a plain file in the build, not
   a network call. The rate board is the first thing a customer sees, so it must
   never depend on a server being awake. Edit the numbers there and redeploy.

   The backend API keeps its own copy for the WhatsApp bot; the admin screen
   writes to that, not to this. */
import { useMemo } from 'react'
import { RATES } from '../data/rates'
import { RatesContext } from './rates-context'

export function RatesProvider({ children }) {
  /* Status is always 'ready': the data ships with the page, so the
     'loading' and 'unavailable' branches in the displays never fire.
     `refresh` stays on the contract so callers need no special case. */
  const value = useMemo(
    () => ({ rates: RATES, status: 'ready', refresh: async () => RATES }),
    [],
  )

  return <RatesContext.Provider value={value}>{children}</RatesContext.Provider>
}
