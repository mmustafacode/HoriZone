import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MapPin, Calendar, Users, Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SearchForm } from "@/components/features/search-form";
import { PropertyCard } from "@/components/features/property-card";

// Mock Data
const FEATURED_PROPERTIES = [
  {
    id: 1,
    title: "Alpine Luxury Chalet",
    location: "Zermatt, Switzerland",
    price: 450,
    rating: 4.9,
    image: "/images/chalet-main.jpg", 
  },
  {
    id: 2,
    title: "Modern Beachfront Villa",
    location: "Maui, Hawaii",
    price: 850,
    rating: 4.95,
    image: "/images/villa-main.jpg",
  },
  {
    id: 3,
    title: "Secluded Forest Cabin",
    location: "Portland, Oregon",
    price: 180,
    rating: 4.8,
    image: "/images/cabin-main.jpg",
  },
  {
    id: 4,
    title: "Urban Loft in Shibuya",
    location: "Tokyo, Japan",
    price: 220,
    rating: 4.85,
    image: "/images/loft-main.jpg",
  },
];

import { HeroContent } from "@/components/features/hero-content"

export default function GuestHomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <Image
          src="/images/hero-bg.jpg"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        
        <HeroContent />
      </section>

      {/* Popular Stays */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Featured Stays</h2>
            <Link href="/search" className="text-primary font-medium flex items-center hover:underline">
                View all <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        Unlock your home's <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">potential</span>.
                    </h2>
                    <p className="text-slate-300 text-lg md:text-xl max-w-md">
                        Join thousands of hosts earning extra income. We provide the tools, protection, and support you need.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/dashboard">
                            <Button size="lg" className="px-8 font-bold text-lg h-14 bg-white text-indigo-900 hover:bg-indigo-50 shadow-xl shadow-indigo-900/20">
                                Get Started
                            </Button>
                        </Link>
                        <Link href="/become-a-host">
                            <Button size="lg" variant="outline" className="px-8 font-bold text-lg h-14 border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 hidden md:block group">
                     {/* eslint-disable-next-line @next/next/no-img-element */}
                     <img 
                        src="/images/chalet-5.jpg" 
                        alt="Hosting" 
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" 
                     />
                     <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                        <div className="flex items-center gap-4 text-white">
                             <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center font-bold">
                                $
                             </div>
                             <div>
                                 <p className="font-bold">Earn up to $4,500/mo</p>
                                 <p className="text-xs text-white/70">Based on comparable listings</p>
                             </div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
