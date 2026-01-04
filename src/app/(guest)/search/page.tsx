"use client"

import { useState, useMemo, Suspense, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Star, MapPin, Filter, Loader2, Heart, List, SlidersHorizontal, Map as MapIcon } from "lucide-react"
import Link from "next/link"
import { PropertyCard } from "@/components/features/property-card"
import { cn } from "@/lib/utils"

// Dynamic import for Map to avoid SSR issues
const MapView = dynamic(() => import("@/components/features/map-view"), { 
    ssr: false,
    loading: () => <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center text-muted-foreground">Loading Map...</div>
})

const MOCK_RESULTS = [
  { id: 1, title: "Alpine Luxury Chalet", location: "Zermatt, Switzerland", price: 450, rating: 4.9, image: "/images/chalet-main.jpg", coordinates: [46.0207, 7.7491] as [number, number], capacity: 6 },
  { id: 2, title: "Modern Beachfront Villa", location: "Maui, Hawaii", price: 850, rating: 4.95, image: "/images/villa-main.jpg", coordinates: [20.7984, -156.3319] as [number, number], capacity: 8 },
  { id: 3, title: "Secluded Forest Cabin", location: "Portland, Oregon", price: 180, rating: 4.8, image: "/images/cabin-main.jpg", coordinates: [45.5152, -122.6784] as [number, number], capacity: 4 },
  { id: 4, title: "Urban Loft in Shibuya", location: "Tokyo, Japan", price: 220, rating: 4.85, image: "/images/loft-main.jpg", coordinates: [35.6895, 139.6917] as [number, number], capacity: 2 },
  { id: 5, title: "Cozy Paris Apartment", location: "Paris, France", price: 300, rating: 4.7, image: "/images/paris-main.jpg", coordinates: [48.8566, 2.3522] as [number, number], capacity: 3 },
  { id: 6, title: "Designer City Apartment", location: "Berlin, Germany", price: 150, rating: 4.75, image: "/images/apartment.jpg", coordinates: [52.5200, 13.4050] as [number, number], capacity: 2 },
  { id: 7, title: "Lakeside Retreat", location: "Como, Italy", price: 600, rating: 4.92, image: "/images/lake.jpg", coordinates: [45.8080, 9.0852] as [number, number], capacity: 6 },
  { id: 8, title: "Mountain View Lodge", location: "Aspen, USA", price: 950, rating: 4.98, image: "/images/mountain.jpg", coordinates: [39.1911, -106.8175] as [number, number], capacity: 10 },
  { id: 9, title: "Cozy Winter Cabin", location: "Reykjavik, Iceland", price: 280, rating: 4.88, image: "/images/cozy.jpg", coordinates: [64.1466, -21.9426] as [number, number], capacity: 4 },
];


function SearchContent() {
  const searchParams = useSearchParams()
  const locationQuery = searchParams.get("location")?.toLowerCase() || ""
  const typeQuery = searchParams.get("type")?.toLowerCase() || ""
  const guestsQuery = parseInt(searchParams.get("guests") || "1")
  
  const [showMap, setShowMap] = useState(false)
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Auto-toggle map on desktop
  useEffect(() => {
    const handleResize = () => {
       if (window.innerWidth >= 768) {
           setShowMap(true)
       } else {
           setShowMap(false)
       }
    }
    
    // Initial check
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  /* eslint-disable react-hooks/exhaustive-deps */
  const filteredResults = useMemo(() => {
    return MOCK_RESULTS.filter(item => {
        // Location Filter
        const matchesLocation = !locationQuery || 
            item.location.toLowerCase().includes(locationQuery) || 
            item.title.toLowerCase().includes(locationQuery)

        // Type Filter (approximate based on title for now)
        const matchesType = !typeQuery || 
            item.title.toLowerCase().includes(typeQuery) ||
            typeQuery === 'all'
            
        // Guest Filter
        const matchesGuests = item.capacity >= guestsQuery
        
        // Mock "Active Filters" logic (For demo purposes, we'll just say if 'Price' is active, filter < 300, etc.)
        // In a real app, these would be specific values.
        let matchesFilters = true
        if (activeFilters.includes("Price")) {
            matchesFilters = matchesFilters && item.price < 400
        }
        if (activeFilters.includes("Type of place")) {
             // Mock logic
             matchesFilters = matchesFilters && true 
        }

        return matchesLocation && matchesType && matchesGuests && matchesFilters
    })
  }, [locationQuery, typeQuery, guestsQuery, activeFilters])

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-white">
        {/* Filters Bar */}
        <div className="sticky top-0 z-40 bg-white border-b px-6 py-4 flex items-center gap-3 overflow-x-auto scrollbar-hide shadow-sm">
            <Button variant="outline" className="rounded-xl flex items-center gap-2 border-gray-200 hover:border-black hover:bg-transparent h-10 px-4 transition-all">
                <Filter className="h-4 w-4" /> <span className="font-medium text-sm">Filters</span>
            </Button>
            <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
            {["Price", "Type of place", "Amenities", "Rooms & Beds", "Property type"].map((filter) => {
                const isActive = activeFilters.includes(filter)
                return (
                    <Button 
                        key={filter} 
                        variant="outline" 
                        onClick={() => toggleFilter(filter)}
                        className={cn(
                            "rounded-full text-sm font-medium border h-10 px-4 transition-all hover:bg-transparent",
                            isActive 
                                ? "border-black bg-gray-50 text-black ring-1 ring-black" 
                                : "border-gray-200 hover:border-black text-gray-700"
                        )}
                    >
                        {filter}
                    </Button>
                )
            })}
            
            <div className="ml-auto flex items-center gap-2 md:hidden">
                <Button variant="outline" size="sm" onClick={() => setShowMap(!showMap)}>
                    {showMap ? "Show List" : "Show Map"}
                </Button>
            </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
            {/* List View */}
            <div className={`flex-1 overflow-y-auto ${showMap ? 'hidden md:block md:w-1/2 lg:w-3/5' : 'block w-full'}`}>
                <div className="p-6">
                    <div className="mb-4 text-sm text-gray-500 font-medium">
                        {filteredResults.length} stays in {locationQuery || "popular locations"}
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
                        {filteredResults.length === 0 ? (
                            <div className="col-span-full py-20 flex flex-col items-center text-center">
                                <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <MapPin className="h-8 w-8 text-gray-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900">No matches found</h3>
                                <p className="text-gray-500 max-w-xs mt-2">
                                    We couldn't find any stays matching your search. Try adjusting your dates or filters.
                                </p>
                                <Button 
                                    variant="outline" 
                                    className="mt-6 border-black text-black hover:bg-gray-50"
                                    onClick={() => setActiveFilters([])}
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        ) : (
                            filteredResults.map((prop) => (
                                <div key={prop.id} className="block h-full">
                                    <PropertyCard property={prop} />
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Map View */}
            <div className={`relative ${!showMap ? 'hidden' : 'block w-full md:block md:w-1/2 lg:w-2/5'} bg-gray-100 border-l border-gray-200`}>
                 <div className="sticky top-0 h-full w-full">
                     <MapView properties={filteredResults} />
                 </div>
            </div>
        </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}
