"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Plus, DollarSign, Users, Home, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight, MoreHorizontal, Download } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function HostDashboard() {
  const handleDownload = () => {
      // In a real app, this would trigger a download
      alert("Downloading earnings report...")
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, Host! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-white" onClick={handleDownload}>
                <Download className="h-4 w-4" /> Download Report
            </Button>
            <Link href="/host/listings/create">
                <Button className="bg-black text-white hover:bg-gray-800 shadow-lg transition-all gap-2 rounded-xl">
                    <Plus className="h-4 w-4" /> Create Listing
                </Button>
            </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
            title="Total Revenue" 
            value="$45,231.89" 
            trend="+20.1%" 
            trendUp={true}
            icon={DollarSign}
            description="from last month"
        />
        <StatsCard 
            title="Active Bookings" 
            value="24" 
            trend="+4" 
            trendUp={true}
            icon={Calendar}
            description="new this week"
        />
        <StatsCard 
            title="Properties" 
            value="12" 
            trend="0" 
            trendUp={true} // neutral
            icon={Home}
            description="listed properties"
        />
         <StatsCard 
            title="Total Views" 
            value="3.4k" 
            trend="+12%" 
            trendUp={true} 
            icon={TrendingUp}
            description="in the last 30 days"
        />
      </div>

      {/* Breakdown Section */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="col-span-2 shadow-sm border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>You have 3 unread notifications</CardDescription>
            </div>
            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
               {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-start gap-4 group cursor-pointer hover:bg-gray-50/50 p-2 rounded-lg transition-colors -mx-2">
                    <div className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center text-white shadow-sm shrink-0",
                        i === 1 ? "bg-blue-500" : i === 2 ? "bg-emerald-500" : "bg-gray-900" 
                    )}>
                        {i === 1 ? <Calendar className="h-5 w-5" /> : i === 2 ? <DollarSign className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                    </div>
                    <div className="space-y-1 flex-1">
                      <p className="text-sm font-medium text-gray-900 leading-none flex justify-between">
                         <span>New booking request</span>
                         <span className="text-xs text-muted-foreground font-normal">2 min ago</span>
                      </p>
                      <p className="text-sm text-gray-500">
                        Guest requested <span className="font-medium text-gray-900">"Alpine Chalet"</span> for 3 nights.
                      </p>
                    </div>
                  </div>
               ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Listings */}
        <Card className="shadow-sm border-gray-100 h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Top Listings</CardTitle>
            <CardDescription>By revenue this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                   <div className="h-12 w-20 bg-gray-100 rounded-lg relative overflow-hidden shadow-sm">
                       <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb" alt="" className="object-cover h-full w-full" />
                   </div>
                   <div className="flex-1 min-w-0">
                       <p className="text-sm font-semibold truncate">Alpine Chalet</p>
                       <p className="text-xs text-muted-foreground truncate">Zermatt, Switzerland</p>
                   </div>
                   <div className="font-bold text-sm">$12,450</div>
               </div>
               <div className="flex items-center gap-4">
                   <div className="h-12 w-20 bg-gray-100 rounded-lg relative overflow-hidden shadow-sm">
                       <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2" alt="" className="object-cover h-full w-full" />
                   </div>
                   <div className="flex-1 min-w-0">
                       <p className="text-sm font-semibold truncate">Modern Villa</p>
                       <p className="text-xs text-muted-foreground truncate">Maui, Hawaii</p>
                   </div>
                   <div className="font-bold text-sm">$8,300</div>
               </div>
               <div className="flex items-center gap-4">
                   <div className="h-12 w-20 bg-gray-100 rounded-lg relative overflow-hidden shadow-sm">
                       <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688" alt="" className="object-cover h-full w-full" />
                   </div>
                   <div className="flex-1 min-w-0">
                       <p className="text-sm font-semibold truncate">Tokyo Loft</p>
                       <p className="text-xs text-muted-foreground truncate">Shibuya, Japan</p>
                   </div>
                   <div className="font-bold text-sm">$4,200</div>
               </div>
            </div>
            <Button variant="outline" className="w-full mt-6 text-xs h-9">View All Listings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatsCard({ title, value, trend, trendUp, icon: Icon, description }: any) {
    return (
        <Card className="shadow-sm border-gray-100 overflow-hidden relative">
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <div className={cn("p-2 rounded-lg bg-gray-50", trendUp ? "text-gray-900" : "text-gray-900")}>
                        <Icon className="h-5 w-5" />
                    </div>
                    <div className={cn("flex items-center text-xs font-medium px-2 py-1 rounded-full", 
                        trendUp ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    )}>
                        {trendUp ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                        {trend}
                    </div>
                </div>
                <div className="mt-4">
                    <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold tracking-tight">{value}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{description}</p>
                </div>
            </div>
        </Card>
    )
}
