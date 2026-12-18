/* The context object alone, so the provider file and the hook file can each
   stay a single-purpose module. */
import { createContext } from 'react'

export const WishlistContext = createContext(null)
