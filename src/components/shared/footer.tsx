import { Facebook, Instagram, Twitter, Linkedin, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
                <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                    </div>
                    <span className="font-bold text-xl text-white">HoriZone</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                    Discover the world's most unique homes and experiences. From cozy cabins to luxury villas, find your perfect stay.
                </p>
                <div className="flex gap-4 pt-2">
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-white/10 hover:text-white text-slate-400">
                        <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-white/10 hover:text-white text-slate-400">
                        <Instagram className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-white/10 hover:text-white text-slate-400">
                        <Facebook className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-white/10 hover:text-white text-slate-400">
                        <Linkedin className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            
            <div>
                <h3 className="font-semibold text-white mb-4">Support</h3>
                <ul className="space-y-2 text-sm text-slate-400 space-y-3">
                    <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">AirCover</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Anti-discrimination</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Disability support</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Cancellation options</a></li>
                </ul>
            </div>

            <div>
                <h3 className="font-semibold text-white mb-4">Hosting</h3>
                <ul className="space-y-2 text-sm text-slate-400 space-y-3">
                    <li><a href="/become-a-host" className="hover:text-primary transition-colors">Horizon your home</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">AirCover for Hosts</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Hosting resources</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Community forum</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Hosting responsibly</a></li>
                </ul>
            </div>

            <div>
                <h3 className="font-semibold text-white mb-4">HoriZone</h3>
                <ul className="space-y-2 text-sm text-slate-400 space-y-3">
                    <li><a href="#" className="hover:text-primary transition-colors">Newsroom</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">New features</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Investors</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Gift cards</a></li>
                </ul>
            </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div className="flex gap-4">
                <span>© 2025 HoriZone, Inc.</span>
                <span className="hidden md:inline">·</span>
                <a href="#" className="hover:text-slate-300">Privacy</a>
                <span className="hidden md:inline">·</span>
                <a href="#" className="hover:text-slate-300">Terms</a>
                <span className="hidden md:inline">·</span>
                <a href="#" className="hover:text-slate-300">Sitemap</a>
            </div>
            <div className="flex items-center gap-1">
                <span>Made with</span>
                <Heart className="h-3 w-3 text-red-500 fill-red-500" />
                <span>by Mustafa</span>
            </div>
        </div>
      </div>
    </footer>
  )
}
