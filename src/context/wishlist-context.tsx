"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface WishlistContextType {
  wishlist: number[] // Storing IDs of liked properties
  addToWishlist: (id: number) => void
  removeFromWishlist: (id: number) => void
  isInWishlist: (id: number) => boolean
  toggleWishlist: (id: number) => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<number[]>([])

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("horizon_wishlist")
    if (saved) {
      try {
        setWishlist(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to parse wishlist", e)
      }
    }
  }, [])

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem("horizon_wishlist", JSON.stringify(wishlist))
  }, [wishlist])

  const addToWishlist = (id: number) => {
    if (!wishlist.includes(id)) {
      setWishlist((prev) => [...prev, id])
    }
  }

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((itemId) => itemId !== id))
  }

  const isInWishlist = (id: number) => wishlist.includes(id)

  const toggleWishlist = (id: number) => {
    if (isInWishlist(id)) {
      removeFromWishlist(id)
    } else {
      addToWishlist(id)
    }
  }

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
