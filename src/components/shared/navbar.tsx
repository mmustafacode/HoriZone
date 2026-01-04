"use client"

import Link from "next/link"
import { Search, Menu, User, Heart, LogIn, UserPlus } from "lucide-react"
import { useWishlist } from "@/context/wishlist-context"
import { useState, useRef, useEffect } from "react"

import { Button } from "@/components/ui/button"

export function Navbar() {
  const { wishlist } = useWishlist()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 hidden md:flex">
          <Link className="mr-6 flex items-center space-x-2 group" href="/">
            <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/25 transition-transform group-hover:scale-110 duration-300">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
               </svg>
            </div>
            <span className="hidden font-bold sm:inline-block text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-200">
              HoriZone
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/search"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Explore
            </Link>
            <Link
              href="/search?type=stays"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Stays
            </Link>
            <Link
              href="/search?type=experiences"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Experiences
            </Link>
          </nav>
        </div>
        
        {/* Mobile Logo */}
        <div className="flex flex-1 items-center md:hidden">
            <Link href="/" className="font-bold">HoriZone</Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="w-full flex-1 md:w-auto md:flex-none">
             {/* Small Search trigger for mobile/desktop */}
             <Link href="/search">
                <Button variant="outline" className="hidden md:inline-flex w-full justify-start text-muted-foreground sm:w-64 hover:bg-muted hover:text-foreground">
                    <Search className="mr-2 h-4 w-4" />
                    Search destinations...
                </Button>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Search className="h-5 w-5" />
                </Button>
             </Link>
          </div>
          <nav className="flex items-center space-x-2">
            <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Switch to Hosting
                </Button>
            </Link>
            
            <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="rounded-full relative hover:bg-rose-50 hover:text-rose-600 transition-colors group">
                    <Heart className={wishlist.length > 0 ? "h-5 w-5 fill-rose-500 text-rose-500" : "h-5 w-5 group-hover:text-rose-600"} />
                    {wishlist.length > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-in zoom-in duration-300">
                            {wishlist.length}
                        </span>
                    )}
                    <span className="sr-only">Wishlist</span>
                </Button>
            </Link>

            {/* User Dropdown */}
            <div className="relative" ref={dropdownRef}>
                <Button 
                    size="icon" 
                    className="rounded-full bg-primary/10 text-primary hover:bg-primary/20 shadow-none border-0"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account</span>
                </Button>
                
                {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-100 bg-white shadow-lg animate-in fade-in zoom-in-95 duration-200 p-1">
                        <Link href="/login" onClick={() => setIsDropdownOpen(false)}>
                            <div className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <LogIn className="h-4 w-4 text-gray-500" />
                                Log in
                            </div>
                        </Link>
                        <Link href="/signup" onClick={() => setIsDropdownOpen(false)}>
                            <div className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <UserPlus className="h-4 w-4 text-gray-500" />
                                Sign up
                            </div>
                        </Link>
                        <div className="h-[1px] bg-gray-100 my-1" />
                        <div className="px-3 py-2 text-xs text-muted-foreground">
                            Host your home
                        </div>
                        <div className="px-3 py-2 text-xs text-muted-foreground">
                            Help Center
                        </div>
                    </div>
                )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
