/* The day's metal rates, from anywhere below <RatesProvider>.
   `status` is 'loading', 'ready' or 'unavailable' — callers render nothing
   unless it is 'ready', so a rate display never appears broken. */
import { useContext } from 'react'
import { RatesContext } from '../context/rates-context'

export default function useRates() {
  return useContext(RatesContext)
}
