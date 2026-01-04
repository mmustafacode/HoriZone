import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, MoreVertical, Search, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

const LISTINGS = [
    { title: "Alpine Luxury Chalet", status: "Active", price: 450, views: 1240, location: "Zermatt", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" },
    { title: "Modern Beachfront Villa", status: "Booked", price: 850, views: 890, location: "Maui", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" },
    { title: "Secluded Forest Cabin", status: "Active", price: 180, views: 2300, location: "Portland", image: "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" },
]

export default function ListingsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Listings</h1>
                    <p className="text-muted-foreground">Manage your properties and availability.</p>
                </div>
                <Link href="/host/listings/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Create Listing
                    </Button>
                </Link>
            </div>

            <Card>
                <div className="p-4 flex items-center gap-4 border-b">
                     <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search listings..." className="pl-8" />
                     </div>
                     <div className="flex gap-2 ml-auto">
                        <Button variant="outline" size="sm">Filter</Button>
                        <Button variant="outline" size="sm">Sort</Button>
                     </div>
                </div>
                <div className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                            <tr>
                                <th className="px-6 py-3">Property</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Price</th>
                                <th className="px-6 py-3">Views</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {LISTINGS.map((listing, i) => (
                                <tr key={i} className="hover:bg-muted/30">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg overflow-hidden relative">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={listing.image} alt="" className="object-cover h-full w-full" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-foreground">{listing.title}</div>
                                                <div className="text-xs text-muted-foreground">{listing.location}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${listing.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {listing.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-medium">${listing.price}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{listing.views}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
