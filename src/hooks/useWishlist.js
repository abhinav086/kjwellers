/* Read the wishlist from anywhere below <WishlistProvider>. */
import { useContext } from 'react'
import { WishlistContext } from '../context/wishlist-context'

export default function useWishlist() {
  const value = useContext(WishlistContext)
  if (!value) {
    throw new Error('useWishlist must be used inside <WishlistProvider>')
  }
  return value
}
