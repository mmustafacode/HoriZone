"use client"

import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropertyCard } from "@/components/features/property-card"
import { useWishlist } from "@/context/wishlist-context"

// Importing mock data from shared location or redefining it (since it's mock).
// For simplicity in this demo, I'll copy the mock data here. In a real app, this would come from an API/shared file.
const MOCK_PROPERTIES = [
  { id: 1, title: "Alpine Luxury Chalet", location: "Zermatt, Switzerland", price: 450, rating: 4.9, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", coordinates: [46.0207, 7.7491] as [number, number], capacity: 6 },
  { id: 2, title: "Modern Beachfront Villa", location: "Maui, Hawaii", price: 850, rating: 4.95, image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", coordinates: [20.7984, -156.3319] as [number, number], capacity: 8 },
  { id: 3, title: "Secluded Forest Cabin", location: "Portland, Oregon", price: 180, rating: 4.8, image: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", coordinates: [45.5152, -122.6784] as [number, number], capacity: 4 },
  { id: 4, title: "Urban Loft in Shibuya", location: "Tokyo, Japan", price: 220, rating: 4.85, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1380&q=80", coordinates: [35.6895, 139.6917] as [number, number], capacity: 2 },
  { id: 5, title: "Cozy Paris Apartment", location: "Paris, France", price: 300, rating: 4.7, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80", coordinates: [48.8566, 2.3522] as [number, number], capacity: 3 },
]

export default function WishlistPage() {
  const { wishlist } = useWishlist()
  
  const favoriteProperties = MOCK_PROPERTIES.filter(p => wishlist.includes(p.id))

  return (
    <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-64px)]">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
            </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
        <div className="ml-auto bg-red-50 text-red-600 px-4 py-1.5 rounded-full font-medium text-sm flex items-center gap-2">
            <Heart className="h-4 w-4 fill-current" />
            {wishlist.length} saved
        </div>
      </div>

      {favoriteProperties.length === 0 ? (
        <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-muted-foreground/25">
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                As you explore, click the heart icon to save your favorite stays and experiences here.
            </p>
            <Link href="/search">
                <Button>Start Exploring</Button>
            </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteProperties.map(property => (
                <div key={property.id} className="block h-full">
                    <PropertyCard property={property} />
                </div>
            ))}
        </div>
      )}
    </div>
  )
}
