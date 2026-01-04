"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { 
    format, 
    addMonths, 
    subMonths, 
    startOfMonth, 
    endOfMonth, 
    eachDayOfInterval, 
    isSameMonth, 
    isSameDay, 
    isToday,
    startOfWeek,
    endOfWeek
} from "date-fns"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface SimpleCalendarProps {
  className?: string
  selected?: Date
  onSelect?: (date: Date) => void
}

export function SimpleCalendar({ className, selected, onSelect }: SimpleCalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date())

  const previousMonth = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentMonth(subMonths(currentMonth, 1))
  }
  
  const nextMonth = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  })

  // Short day names
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  return (
    <div 
        className={cn("p-4 bg-white rounded-xl shadow-xl border border-border w-[280px] text-gray-900", className)}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
    >
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-600 hover:text-gray-900 hover:bg-gray-100" onClick={previousMonth}>
            <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="font-semibold text-sm text-gray-900">
            {format(currentMonth, "MMMM yyyy")}
        </span>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-600 hover:text-gray-900 hover:bg-gray-100" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-bold text-gray-400">
        {weekDays.map((day) => (
            <div key={day}>{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, dayIdx) => {
            const isSelected = selected && isSameDay(day, selected)
            const isCurrentMonth = isSameMonth(day, currentMonth)
            const isDayToday = isToday(day)

            return (
                <div key={day.toString()} className="relative aspect-square">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-full w-full rounded-full text-xs font-medium p-0 transition-colors",
                            !isCurrentMonth && "text-gray-300 opacity-50", 
                            isCurrentMonth && !isSelected && "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600",
                            isSelected && "bg-indigo-600 text-white hover:bg-indigo-700 hover:text-white shadow-md",
                            isDayToday && !isSelected && "border border-indigo-600 text-indigo-600 font-bold"
                        )}
                        onClick={(e) => {
                            e.stopPropagation()
                            onSelect && onSelect(day)
                        }}
                    >
                        {format(day, "d")}
                    </Button>
                </div>
            )
        })}
      </div>
    </div>
  )
}
