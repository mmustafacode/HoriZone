import { LayoutDashboard, Building, CalendarDays, Wallet, LogOut, Settings } from "lucide-react"
import Link from "next/link"

export default function HostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-50/50">
      <aside className="w-72 bg-white border-r border-gray-100 hidden md:flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
             <div className="h-8 w-8 rounded-xl bg-black flex items-center justify-center text-white shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
             </div>
             <div>
                <h2 className="font-bold text-lg leading-tight">HoriZone</h2>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Host</span>
             </div>
        </div>
        
        <nav className="space-y-1.5 flex-1">
          <Link href="/dashboard">
            <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl bg-black text-white shadow-sm transition-all group">
                <LayoutDashboard className="h-4 w-4" />
                Overview
            </div>
          </Link>
          <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-gray-600 hover:bg-gray-100/80 hover:text-black cursor-pointer transition-colors group">
                <Building className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                Listings
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-gray-600 hover:bg-gray-100/80 hover:text-black cursor-pointer transition-colors group">
                <CalendarDays className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                Bookings
                <span className="ml-auto bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-gray-600 hover:bg-gray-100/80 hover:text-black cursor-pointer transition-colors group">
                <Wallet className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                Earnings
          </div>
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100 space-y-1.5">
            <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-gray-600 hover:bg-gray-100/80 hover:text-black cursor-pointer transition-colors">
                <Settings className="h-4 w-4" />
                Settings
            </div>
            <Link 
                href="/" 
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
            >
                <LogOut className="h-4 w-4" />
                Switch to Guest
            </Link>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
