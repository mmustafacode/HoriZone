
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Star, MapPin, Share, Heart, User, Wifi, Car, Utensils, Tv, Check, Shield, Flag, Construction, X } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

// Mock Data
const PROPERTY = {
  id: 1,
  title: "Alpine Luxury Chalet with Panoramic Views",
  location: "Zermatt, Valais, Switzerland",
  price: 450,
  rating: 4.9,
  reviews: 128,
  description: "Experience the ultimate alpine getaway in this stunning luxury chalet. Located in the heart of Zermatt, this property offers breathtaking views of the iconic Matterhorn. Featuring modern amenities, a private spa, and direct ski-in/ski-out access, it's the perfect retreat for families and groups looking for an unforgettable Swiss vacation.\n\nThe chalet blends traditional alpine charm with contemporary design, boasting floor-to-ceiling windows that flood the space with natural light.",
  host: {
    name: "Elena",
    joined: "May 2018",
    isSuperhost: true,
    image: "/images/host-elena.jpg"
  },
  amenities: [
    { icon: Wifi, label: "Fast Wi-Fi" },
    { icon: Car, label: "Free parking on premises" },
    { icon: Utensils, label: "Fully equipped kitchen" },
    { icon: Tv, label: "Smart TV with Netflix" },
    { icon: Check, label: "Self check-in" },
    { icon: Shield, label: "Security cameras" }
  ],
  images: [
    "/images/chalet-main.jpg",
    "/images/chalet-2.jpg", 
    "/images/chalet-3.jpg",
    "/images/chalet-4.jpg",
    "/images/chalet-5.jpg"
  ]
}




import { useState } from "react"

export default function RoomPage({ params }: { params: { id: string } }) {
  // In a real app, fetch(params.id)
  const [isShared, setIsShared] = useState(false)
  const [showDevPopup, setShowDevPopup] = useState(false)

  const handleShare = async () => {
    if (typeof navigator !== 'undefined') {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: PROPERTY.title,
                    text: `Check out this amazing place in ${PROPERTY.location}`,
                    url: window.location.href,
                })
            } catch (err) {
                // Share cancelled or failed, fallback to clipboard
                console.log("Share failed or cancelled", err)
                navigator.clipboard.writeText(window.location.href)
                setIsShared(true)
                setTimeout(() => setIsShared(false), 2000)
            }
        } else {
            navigator.clipboard.writeText(window.location.href)
            setIsShared(true)
            setTimeout(() => setIsShared(false), 2000)
        }
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="container mx-auto px-4 pt-6 md:pt-8">
        
        {/* Title Header */}
        <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">{PROPERTY.title}</h1>
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 text-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-600">
                <span className="flex items-center font-medium text-gray-900 underline decoration-gray-300 underline-offset-2 cursor-pointer hover:decoration-black transition-all">
                    <Star className="h-4 w-4 fill-black text-black mr-1" />
                    {PROPERTY.rating} · {PROPERTY.reviews} reviews
                </span>
                <span className="hidden md:inline text-gray-300">|</span>
                <span className="flex items-center font-medium underline decoration-gray-300 underline-offset-2 cursor-pointer hover:decoration-black transition-all">
                    {PROPERTY.host.isSuperhost && "Superhost · "} {PROPERTY.location}
                </span>
            </div>
            <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleShare} className="h-9 px-3 hover:bg-gray-100 rounded-lg underline decoration-transparent hover:decoration-gray-400 transition-all">
                    {isShared ? (
                        <>
                            <Check className="h-4 w-4 mr-2" /> Copied
                        </>
                    ) : (
                        <>
                            <Share className="h-4 w-4 mr-2" /> Share
                        </>
                    )}
                </Button>
                <Button variant="ghost" size="sm" className="h-9 px-3 hover:bg-gray-100 rounded-lg underline decoration-transparent hover:decoration-gray-400 transition-all">
                    <Heart className="h-4 w-4 mr-2" /> Save
                </Button>
            </div>
            </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-[40vh] md:h-[550px] rounded-xl md:rounded-2xl overflow-hidden mb-8 relative md:shadow-sm">
            <div className="md:col-span-2 md:row-span-2 relative group cursor-pointer">
                <Image src={PROPERTY.images[0]} alt="Main" fill className="object-cover group-hover:brightness-95 transition-all duration-300" priority />
            </div>
            <div className="hidden md:block relative group cursor-pointer">
                <Image src={PROPERTY.images[1]} alt="Sub 1" fill className="object-cover group-hover:brightness-95 transition-all duration-300" />
            </div>
            <div className="hidden md:block relative group cursor-pointer">
                <Image src={PROPERTY.images[2]} alt="Sub 2" fill className="object-cover group-hover:brightness-95 transition-all duration-300" />
            </div>
            <div className="hidden md:block relative group cursor-pointer">
                <Image src={PROPERTY.images[3]} alt="Sub 3" fill className="object-cover group-hover:brightness-95 transition-all duration-300" />
            </div>
            <div className="hidden md:block relative group cursor-pointer">
                <Image src={PROPERTY.images[4]} alt="Sub 4" fill className="object-cover group-hover:brightness-95 transition-all duration-300" />
                <Button variant="secondary" size="sm" className="absolute bottom-4 right-4 shadow-md bg-white/90 text-black hover:bg-white backdrop-blur-sm border border-black/10">
                    <span className="mr-2">•••</span> Show all photos
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Left Column: Details */}
            <div className="md:col-span-2 space-y-10">
                
                {/* Host Info */}
                <div className="flex justify-between items-center border-b border-gray-100 pb-8">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Hosted by {PROPERTY.host.name}</h2>
                        <p className="text-gray-500 text-base">Superhost · 4 guests · 2 bedrooms · 2 baths</p>
                    </div>
                    <div className="h-16 w-16 rounded-full overflow-hidden relative border border-gray-200">
                        <Image src={PROPERTY.host.image} alt={PROPERTY.host.name} fill className="object-cover" />
                        {PROPERTY.host.isSuperhost && (
                             <div className="absolute bottom-0 right-0 h-5 w-5 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 transform translate-x-1 translate-y-1">
                                 <Shield className="h-3 w-3 fill-rose-500 text-rose-500" />
                             </div>
                        )}
                    </div>
                </div>
                
                {/* Highlights */}
                <div className="space-y-6 border-b border-gray-100 pb-8">
                    <div className="flex items-start gap-4">
                        <User className="h-6 w-6 text-gray-900 mt-1" />
                        <div>
                            <h3 className="font-semibold text-gray-900">Elena is a Superhost</h3>
                            <p className="text-gray-500 text-sm">Superhosts are experienced, highly rated hosts.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-gray-900 mt-1" />
                        <div>
                            <h3 className="font-semibold text-gray-900">Great location</h3>
                            <p className="text-gray-500 text-sm">95% of recent guests gave the location a 5-star rating.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Check className="h-6 w-6 text-gray-900 mt-1" />
                        <div>
                            <h3 className="font-semibold text-gray-900">Free cancellation for 48 hours</h3>
                            <p className="text-gray-500 text-sm">Get a full refund if you change your mind.</p>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="border-b border-gray-100 pb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">About this place</h3>
                <div className="text-gray-600 leading-relaxed space-y-4 whitespace-pre-line">
                    <p>{PROPERTY.description}</p>
                </div>
                <Button variant="link" className="px-0 mt-2 font-semibold text-black underline decoration-black underline-offset-2">Show more</Button>
                </div>

                {/* Amenities */}
                <div className="border-b border-gray-100 pb-8">
                    <h3 className="text-xl font-semibold mb-6 text-gray-900">What this place offers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PROPERTY.amenities.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-gray-600">
                                <item.icon className="h-5 w-5 text-gray-400" /> 
                                <span className="text-base">{item.label}</span>
                            </div>
                        ))}
                    </div>
                    <Button variant="outline" className="mt-8 border-black text-black hover:bg-gray-50 px-6 py-5 h-auto rounded-lg font-semibold">
                        Show all 32 amenities
                    </Button>
                </div>
            </div>

            {/* Right Column: Booking Card - Sticky */}
            <div className="relative md:block hidden">
                <div className="sticky top-24">
                <Card className="shadow-[0_6px_16px_rgba(0,0,0,0.12)] border border-gray-200 rounded-xl overflow-hidden">
                    <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-end mb-2">
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-gray-900">${PROPERTY.price}</span>
                                <span className="text-gray-500 font-light">night</span>
                            </div>
                            <div className="flex items-center text-sm font-semibold underline decoration-gray-400 underline-offset-2 cursor-pointer text-gray-800">
                                <Star className="h-3 w-3 fill-black mr-1" />
                                {PROPERTY.rating} · {PROPERTY.reviews} reviews
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 border border-gray-400 rounded-xl overflow-hidden mb-4">
                            <div className="border-r border-b border-gray-400 p-3 hover:bg-gray-50 cursor-pointer transition-colors relative">
                                <div className="text-[10px] font-bold uppercase text-gray-800 tracking-wider">Check-in</div>
                                <div className="text-sm text-gray-600 truncate">Add date</div>
                            </div>
                            <div className="border-b border-gray-400 p-3 hover:bg-gray-50 cursor-pointer transition-colors relative">
                                <div className="text-[10px] font-bold uppercase text-gray-800 tracking-wider">Check-out</div>
                                <div className="text-sm text-gray-600 truncate">Add date</div>
                            </div>
                            <div className="col-span-2 p-3 hover:bg-gray-50 cursor-pointer transition-colors relative">
                                <div className="text-[10px] font-bold uppercase text-gray-800 tracking-wider">Guests</div>
                                <div className="text-sm text-gray-900">1 guest</div>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                     <Flag className="h-4 w-4 text-gray-400 transform rotate-180" />
                                </div>
                            </div>
                        </div>

                        <Button size="lg" onClick={() => setShowDevPopup(true)} className="w-full text-lg font-bold bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 h-12 rounded-lg shadow-sm">Reserve</Button>
                        
                        <p className="text-center text-sm text-gray-500 mt-2 font-normal">You won't be charged yet</p>
                        
                        <div className="space-y-3 pt-4 text-gray-600">
                            <div className="flex justify-between">
                                <span className="underline decoration-gray-300">
                                    ${PROPERTY.price} x 5 nights
                                </span>
                                <span>${PROPERTY.price * 5}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="underline decoration-gray-300">Cleaning fee</span>
                                <span>$120</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="underline decoration-gray-300">Service fee</span>
                                <span>$85</span>
                            </div>
                        </div>
                        
                        <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>${PROPERTY.price * 5 + 120 + 85}</span>
                        </div>
                    </CardContent>
                </Card>
                <div className="mt-4 flex justify-center text-gray-400 gap-2 text-sm font-medium cursor-pointer hover:underline">
                    <Flag className="h-4 w-4" /> Report this listing
                </div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Mobile Sticky Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden flex justify-between items-center z-50">
           <div>
               <div className="flex items-baseline gap-1">
                   <span className="text-lg font-bold text-gray-900">${PROPERTY.price}</span>
                   <span className="text-sm text-gray-500"> / night</span>
               </div>
               <div className="text-xs font-semibold underline decoration-gray-400">
                   Add dates
               </div>
           </div>
           <Button onClick={() => setShowDevPopup(true)} className="bg-gradient-to-r from-rose-500 to-rose-600 text-white font-bold h-12 px-8 rounded-lg shadow-sm">
               Reserve
           </Button>
      </div>


      {/* Under Development Popup */}
      {showDevPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowDevPopup(false)} />
          <div className="bg-white rounded-3xl p-8 shadow-2xl relative z-10 w-full max-w-sm text-center animate-in zoom-in-95 duration-200 border border-gray-100">
            <button 
              onClick={() => setShowDevPopup(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="h-16 w-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
              <Construction className="h-8 w-8 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Under Development</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              This feature is currently being built. <br/> Please check back soon!
            </p>
            <Button 
              className="w-full bg-gray-900 text-white hover:bg-gray-800 h-12 rounded-xl font-medium" 
              onClick={() => setShowDevPopup(false)}
            >
              Got it
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
