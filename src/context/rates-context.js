/* The context object alone, so the provider file exports only a component
   and Fast Refresh keeps working. The hook lives in hooks/useRates.js. */
import { createContext } from 'react'

export const RatesContext = createContext({
  rates: null,
  status: 'loading',
  refresh: async () => null,
})
