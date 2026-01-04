"use client"

import Link from "next/link"
import Image from "next/image"
import { Star, MapPin, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useWishlist } from "@/context/wishlist-context"
import { cn } from "@/lib/utils"

interface PropertyProps {
  id: number
  title: string
  location: string
  price: number
  rating: number
  image: string
}

export function PropertyCard({ property }: { property: PropertyProps }) {
  const { isInWishlist, toggleWishlist } = useWishlist()
  
  const isFavorite = isInWishlist(property.id)
  const isGuestFavorite = property.rating >= 4.9

  return (
    <Link href={`/rooms/${property.id}`} className="block h-full group outline-none">
        <Card className="h-full flex flex-col border-none shadow-none bg-transparent">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100 mb-3">
            <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            
            {isGuestFavorite && (
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm items-center z-10 hidden sm:flex">
                    Guest favorite
                </div>
            )}

            <Button 
                size="icon" 
                variant="ghost" 
                className="absolute top-3 right-3 h-8 w-8 rounded-full hover:scale-110 active:scale-95 transition-all z-20 hover:bg-transparent"
                onClick={(e) => {
                    e.preventDefault() // Prevent navigation
                    e.stopPropagation()
                    toggleWishlist(property.id)
                }}
            >
                <Heart 
                    className={cn(
                        "h-6 w-6 stroke-white stroke-[2px]", 
                        isFavorite ? "fill-red-500 stroke-red-500" : "fill-black/50"
                    )} 
                />
            </Button>
        </div>
        <CardContent className="p-0 flex flex-col flex-1">
            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-base text-gray-900 group-hover:text-black line-clamp-1">{property.location}</h3>
                <div className="flex items-center gap-1 text-sm font-medium">
                    <Star className="h-3 w-3 fill-black text-black" />
                    {property.rating}
                </div>
            </div>
            <p className="text-gray-500 text-sm mt-0.5 font-light">
                View of the mountains
            </p>
            <p className="text-gray-500 text-sm mt-0.5 font-light">
                Oct 22 - 27
            </p>
            <div className="mt-2 flex items-baseline gap-1">
                <span className="font-semibold text-gray-900">${property.price}</span>
                <span className="text-gray-900 font-normal">night</span>
            </div>
        </CardContent>
        </Card>
    </Link>
  )
}
