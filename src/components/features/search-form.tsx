"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
// styles import removed
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Calendar, Users, Search } from "lucide-react"
import { SimpleCalendar } from "@/components/ui/simple-calendar"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function SearchForm() {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [guests, setGuests] = useState(1)
  const [showCalendar, setShowCalendar] = useState(false)
  const [showGuestMenu, setShowGuestMenu] = useState(false)

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (location) params.set("location", location)
    if (checkIn) params.set("checkIn", checkIn)
    if (guests > 1) params.set("guests", guests.toString())
    
    router.push(`/search?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-3xl md:rounded-full p-0 shadow-[0_16px_40px_-5px_rgba(0,0,0,0.1)] max-w-4xl mx-auto border border-gray-200">
      <div className="flex flex-col md:flex-row items-center relative h-auto md:h-20">
        
        {/* Location */}
        <div className="relative group flex-1 px-8 py-3 hover:bg-gray-100/50 rounded-full transition-colors cursor-pointer w-full md:w-auto h-full flex flex-col justify-center">
          <label className="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest block mb-0.5 ml-0.5">Where</label>
          <div className="flex items-center text-gray-600 w-full">
             <input 
                placeholder="Search destinations" 
                className="border-none outline-none p-0 h-6 placeholder:text-gray-400 text-sm font-medium w-full bg-transparent truncate leading-none text-gray-900"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
        </div>

        {/* Separator */}
        <div className="hidden md:block h-10 w-[1px] bg-gray-200 shrink-0 my-auto"></div>

        {/* Check-In Date */}
        <div className="relative group flex-1 px-8 py-3 hover:bg-gray-100/50 rounded-full transition-colors cursor-pointer w-full md:w-auto h-full flex flex-col justify-center border-t md:border-t-0 border-gray-100">
          <label className="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest block mb-0.5 ml-0.5">Date</label>
          <div 
             className={cn("text-sm font-medium truncate leading-none py-1", !checkIn ? "text-gray-400" : "text-gray-600")}
             onClick={() => setShowCalendar(!showCalendar)}
          >
             {checkIn ? format(new Date(checkIn), "MMM dd, yyyy") : "Add dates"}
          </div>
          
          {/* Calendar Popover */}
          {showCalendar && (
            <div className="absolute top-[120%] left-0 z-50 animate-in fade-in zoom-in-95 duration-200">
                 {/* Backdrop to close */}
                 <div className="fixed inset-0 z-40" onClick={() => setShowCalendar(false)} />
                 <div className="relative z-50 bg-white rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] p-6 border border-gray-100">
                    <SimpleCalendar 
                        selected={checkIn ? new Date(checkIn) : undefined}
                        onSelect={(date) => {
                            setCheckIn(date.toISOString())
                            setShowCalendar(false)
                        }}
                    />
                 </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="hidden md:block h-10 w-[1px] bg-gray-200 shrink-0 my-auto"></div>

        {/* Guests */}
        <div className="relative group flex-1 px-8 py-3 hover:bg-gray-100/50 rounded-full transition-colors cursor-pointer w-full md:w-auto h-full flex flex-col justify-center border-t md:border-t-0 border-gray-100">
           <label className="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest block mb-0.5 ml-0.5">Who</label>
           <div 
             className={cn("text-sm font-medium truncate leading-none py-1", guests === 0 ? "text-gray-400" : "text-gray-600")}
             onClick={() => setShowGuestMenu(!showGuestMenu)}
           >
              {guests > 0 ? `${guests} guest${guests > 1 ? 's' : ''}` : "Add guests"}
           </div>

           {/* Guests Popover */}
           {showGuestMenu && (
             <div className="absolute top-[120%] right-0 md:left-0 w-72 z-50 animate-in fade-in zoom-in-95 duration-200">
                 <div className="fixed inset-0 z-40" onClick={() => setShowGuestMenu(false)} />
                 <div className="relative z-50 bg-white rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] p-6 border border-gray-100">
                     <div className="flex items-center justify-between">
                         <div>
                             <h4 className="font-bold text-gray-900">Guests</h4>
                             <p className="text-sm text-gray-500">Ages 13 or above</p>
                         </div>
                         <div className="flex items-center gap-3">
                             <Button 
                                variant="outline" 
                                size="icon"
                                className="h-8 w-8 rounded-full border-gray-200 text-gray-600 hover:border-black hover:text-black disabled:opacity-20"
                                onClick={(e) => { e.stopPropagation(); setGuests(Math.max(1, guests - 1)); }}
                                disabled={guests <= 1}
                             >
                                 -
                             </Button>
                             <span className="w-4 text-center font-medium text-gray-900">{guests}</span>
                             <Button 
                                variant="outline" 
                                size="icon"
                                className="h-8 w-8 rounded-full border-gray-200 text-gray-600 hover:border-black hover:text-black"
                                onClick={(e) => { e.stopPropagation(); setGuests(Math.min(20, guests + 1)); }}
                             >
                                 +
                             </Button>
                         </div>
                     </div>
                 </div>
             </div>
           )}
        </div>

        {/* Search Button */}
        <div className="p-2 shrink-0">
          <Button 
            className="w-full md:w-auto rounded-full bg-gradient-to-tr from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 h-14 w-14 md:h-12 md:w-12 p-0 shadow-lg shadow-rose-600/20 transition-all hover:scale-105 flex items-center justify-center"
            onClick={handleSearch}
          >
            <Search className="h-5 w-5 text-white stroke-[3px]" />
          </Button>
        </div>
      </div>
    </div>
  )
}
