import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, ArrowRight } from "lucide-react"

const newsItems = [
    {
        title: "Vasai Virar Municipal Corporation wins Smart City Award 2025",
        date: "Jan 15, 2026",
        author: "Admin Office",
        excerpt: "The corporation has been recognized for its innovative digital governance initiatives and sustainable waste management projects.",
        tag: "Awards"
    },
    {
        title: "New Water Pipeline Project Inaugurated in Nalasopara East",
        date: "Jan 10, 2026",
        author: "Water Dept",
        excerpt: "This new pipeline will solve the water scarcity issue for over 50,000 residents in the eastern sector. Completion expected by June.",
        tag: "Development"
    },
    {
        title: "Property Tax Payment Deadline Extended to March 31st",
        date: "Jan 05, 2026",
        author: "Tax Dept",
        excerpt: "Citizens can avail a 5% rebate on early payment. Online payment portal is fully operational 24/7.",
        tag: "Notice"
    },
    {
        title: "Cleanliness Drive 'Swachh Ward' kicks off next Sunday",
        date: "Jan 02, 2026",
        author: "Health Dept",
        excerpt: "Join us in the community drive to clean public parks and streets. Volunteers can register on the portal.",
        tag: "Event"
    },
    {
        title: "Public Garden Renovation Completed in Virar West",
        date: "Dec 28, 2025",
        author: "City Engineer",
        excerpt: "The renovated garden features a new jogging track, open gym equipment, and a dedicated children's play area.",
        tag: "Development"
    },
    {
        title: "Guidelines for monsoon preparedness issued",
        date: "Dec 20, 2025",
        author: "Disaster Mgmt",
        excerpt: "Citizens are advised to check their building drainage and not to throw garbage in open drains. Emergency numbers listed.",
        tag: "Advisory"
    }
]

export default function BlogsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-12 relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <Link href="/" className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Media & News</h1>
                <p className="text-xl text-blue-100 max-w-2xl">
                    Latest updates, press releases, and official announcements from the Corporation.
                </p>
            </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsItems.map((news, index) => (
                    <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-lg transition-all group">
                        <div className="h-48 bg-slate-200 relative overflow-hidden">
                             {/* Placeholder image logic */}
                             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                             <span className="absolute top-4 left-4 bg-white/90 text-slate-900 text-xs font-bold px-2 py-1 rounded">
                                 {news.tag}
                             </span>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {news.date}</span>
                                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {news.author}</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                                {news.title}
                            </h3>
                            <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                                {news.excerpt}
                            </p>
                            <Button variant="link" className="p-0 text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                                Read Full Story <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}
