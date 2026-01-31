"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
    ArrowLeft, Search, Filter, Info, CheckCircle2, 
    AlertTriangle, Droplets, Trash2, Home, Building2, 
    Trees, Bike, Bus, Lightbulb, FileText, Stethoscope, 
    GraduationCap, Briefcase, Landmark, Shield, Zap, 
    Wifi, Truck, MoreHorizontal, X, Users, Clock,
    ChevronLeft, ChevronRight, LayoutGrid, List, TrendingUp, Star, ArrowRight
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// --- Data: Service Categories ---
const categories = [
    { id: "all", label: "All Services" },
    { id: "civic", label: "Civic & Infrastructure" },
    { id: "health", label: "Health & Sanitation" },
    { id: "revenue", label: "Tax & Revenue" },
    { id: "planning", label: "Town Planning" },
    { id: "licenses", label: "Permits & Licenses" },
    { id: "social", label: "Social Welfare" },
]

// --- Data: Comprehensive Service List ---
const allServices = [
    // Civil / Infrastructure
    { id: 1, title: "Road Pothole Repair", category: "civic", icon: Truck, desc: "Report potholes or road damage for immediate repair.", link: "/complaints/new?cat=road", time: "48 Hrs", docs: ["Photo of Pothole", "Location Pin"], popular: true, status: "active" },
    { id: 2, title: "Street Light Maintenance", category: "civic", icon: Lightbulb, desc: "Fix non-functional or flickering street lights.", link: "/complaints/new?cat=light", time: "24 Hrs", docs: ["Pole Number (if visible)", "Location"], popular: true, status: "active" },
    { id: 3, title: "Water Supply Tanker", category: "civic", icon: Droplets, desc: "Request emergency water tanker supply.", link: "/complaints/new?cat=water", time: "6 Hrs", docs: ["Water Connection No.", "Address Proof"], popular: false, status: "active" },
    { id: 4, title: "Low Water Pressure", category: "civic", icon: Droplets, desc: "Report low pressure or no water supply.", link: "/complaints/new?cat=water", time: "24 Hrs", docs: ["Connection ID"], popular: true, status: "active" },
    { id: 5, title: "Drainage Cleaning", category: "civic", icon: Waves, desc: "Request cleaning of choked gutters or drains.", link: "/complaints/new?cat=drainage", time: "48 Hrs", docs: ["Location Photo"], popular: false, status: "active" },
    { id: 6, title: "Public Toilet Cleaning", category: "civic", icon: Home, desc: "Report unhygienic public toilets.", link: "/complaints/new?cat=toilet", time: "24 Hrs", docs: ["Toilet Location"], popular: false, status: "active" },
    { id: 7, title: "Dead Animal Removal", category: "civic", icon: AlertTriangle, desc: "Request removal of dead stray animals.", link: "/complaints/new?cat=animal", time: "12 Hrs", docs: ["Location"], popular: false, status: "active" },
    
    // Health & Sanitation
    { id: 8, title: "Garbage Not Collected", category: "health", icon: Trash2, desc: "Report missed garbage collection vehicle.", link: "/complaints/new?cat=garbage", time: "24 Hrs", docs: ["House Address"], popular: true, status: "active" },
    { id: 9, title: "Birth Certificate", category: "health", icon: FileText, desc: "Apply for or download birth certificate.", link: "#", time: "7 Days", docs: ["Hospital Discharge Card", "ID Proof"], popular: true, status: "active" },
    { id: 10, title: "Death Certificate", category: "health", icon: FileText, desc: "Apply for or download death certificate.", link: "#", time: "7 Days", docs: ["Doctor's Certificate", "ID Proof"], popular: false, status: "active" },
    { id: 11, title: "Pest Control / Fogging", category: "health", icon: AlertTriangle, desc: "Request mosquito fogging in your area.", link: "/complaints/new?cat=health", time: "3 Days", docs: ["Area Details"], popular: false, status: "active" },
    { id: 12, title: "Stray Dog Nuisance", category: "health", icon: PawPrint, desc: "Report aggressive stray dogs for sterilization.", link: "/complaints/new?cat=animal", time: "7 Days", docs: ["Location"], popular: false, status: "active" },
    { id: 13, title: "Marriage Registration", category: "health", icon: HeartHandshake, desc: "Register marriage and get certificate.", link: "#", time: "15 Days", docs: ["Wedding Card", "Photos", "Witness ID"], popular: true, status: "active" },
    
    // Revenue
    { id: 14, title: "Pay Property Tax", category: "revenue", icon: Landmark, desc: "Pay your annual property tax online.", link: "#", time: "Instant", docs: ["Property ID"], popular: true, status: "active" },
    { id: 15, title: "Property Tax Receipt", category: "revenue", icon: FileCheck, desc: "Download past tax payment receipts.", link: "#", time: "Instant", docs: ["Transaction ID"], popular: false, status: "active" },
    { id: 16, title: "Trade License Renewal", category: "revenue", icon: Briefcase, desc: "Renew your shop & establishment license.", link: "#", time: "7 Days", docs: ["Old License", "Tax Receipt"], popular: false, status: "active" },
    { id: 17, title: "Water Bill Payment", category: "revenue", icon: Droplets, desc: "Pay your water usage bill online.", link: "#", time: "Instant", docs: ["Connection ID"], popular: true, status: "active" },
    
    // Town Planning
    { id: 18, title: "Building Plan Approval", category: "planning", icon: Building2, desc: "Submit building plans for municipal approval.", link: "#", time: "30 Days", docs: ["Architect Plan", "Ownership Proof"], popular: false, status: "active" },
    { id: 19, title: "Illegal Construction", category: "planning", icon: Construction, desc: "Report unauthorized construction.", link: "/complaints/new?cat=illegal", time: "7 Days", docs: ["Photo", "Location"], popular: false, status: "active" },
    { id: 20, title: "Occupancy Certificate", category: "planning", icon: Home, desc: "Apply for OC for new buildings.", link: "#", time: "45 Days", docs: ["Completion Cert", "NOCs"], popular: false, status: "active" },
    
    // Permits
    { id: 21, title: "Fire NOC", category: "licenses", icon: Flame, desc: "Apply for Fire No Objection Certificate.", link: "#", time: "15 Days", docs: ["Building Plan", "Safety Audit"], popular: false, status: "active" },
    { id: 22, title: "Tree Trimming Permission", category: "licenses", icon: Trees, desc: "Permission to trim dangerous tree branches.", link: "#", time: "7 Days", docs: ["Photo of Tree", "Expert Opinion"], popular: false, status: "active" },
    { id: 23, title: "Hawker License", category: "licenses", icon: Store, desc: "Apply for street vending license.", link: "#", time: "30 Days", docs: ["ID Proof", "Residency Proof"], popular: false, status: "active" },
    { id: 24, title: "Advertisement Banner", category: "licenses", icon: Megaphone, desc: "Permission for temporary hoarding/banner.", link: "#", time: "3 Days", docs: ["Banner Design", "Location"], popular: false, status: "active" },

    // Social
    { id: 25, title: "Senior Citizen Card", category: "social", icon: UserCheck, desc: "ID card for senior citizen benefits.", link: "#", time: "15 Days", docs: ["Age Proof", "Address Proof"], popular: false, status: "active" },
    { id: 26, title: "Disabled Pension Scheme", category: "social", icon: UserCheck, desc: "Apply for disability pension.", link: "#", time: "30 Days", docs: ["Disability Cert", "Income Cert"], popular: false, status: "active" },
    
    // Other
    { id: 27, title: "Hall Booking", category: "civic", icon: Building, desc: "Book municipal community halls for events.", link: "#", time: "Instant", docs: ["Date", "Event Details"], popular: false, status: "active" },
    { id: 28, title: "Garden Membership", category: "civic", icon: Flower2, desc: "Apply for municipal garden/gym membership.", link: "#", time: "Instant", docs: ["ID Proof"], popular: false, status: "active" },
    { id: 29, title: "Information (RTI)", category: "civic", icon: ScanSearch, desc: "File a Right To Information application.", link: "#", time: "30 Days", docs: ["Specific Query"], popular: false, status: "active" },
    { id: 30, title: "Library Membership", category: "social", icon: BookOpen, desc: "Join the digital or physical public library.", link: "#", time: "3 Days", docs: ["ID Proof"], popular: false, status: "active" },
]

// Import fix helper variables
import { 
    PawPrint, HeartHandshake, FileCheck, Construction, 
    Flame, Store, Megaphone, UserCheck, Building, 
    Flower2, ScanSearch, BookOpen, Waves 
} from "lucide-react"

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [selectedService, setSelectedService] = useState<any>(null)
  const [showPopularOnly, setShowPopularOnly] = useState(false)
  
  // Filter Logic
  const filteredServices = allServices.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            service.desc.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesTab = activeTab === "all" || service.category === activeTab
      const matchesPopular = !showPopularOnly || service.popular
      return matchesSearch && matchesTab && matchesPopular
  })

  // Stats
  const totalServices = allServices.length
  const popularServices = allServices.filter(s => s.popular).length

  // Grouped Icons for Categories
  const getCategoryIcon = (id: string) => {
      switch(id) {
          case 'civic': return Home;
          case 'health': return Stethoscope;
          case 'revenue': return Landmark;
          case 'planning': return Building2;
          case 'licenses': return FileText;
          case 'social': return Users;
          default: return LayoutGrid;
      }
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
        
        {/* Premium Header - Official Government Style */}
        <div className="bg-white border-b border-slate-200 pt-24 pb-12 relative overflow-hidden">
             {/* Tricolor Accent */}
             <div className="absolute top-0 left-0 right-0 h-1 flex">
                 <div className="flex-1 bg-[#FF9933]" />
                 <div className="flex-1 bg-white" />
                 <div className="flex-1 bg-[#138808]" />
             </div>

             {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-[0.03]" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="max-w-2xl">
                         <Badge className="mb-4 bg-[#FF9933]/10 text-[#FF9933] border-[#FF9933]/20 hover:bg-[#FF9933]/10">
                            <Landmark className="w-3 h-3 mr-1" /> Official Service Portal
                         </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-3 text-slate-900 font-serif">Citizen Services</h1>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Browse {totalServices} municipal services. Apply online, track status, and get instant updates.
                        </p>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="flex gap-4">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#1a3c6e] font-serif">{totalServices}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Services</div>
                        </div>
                        <div className="w-px bg-slate-200" />
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#FF9933] font-serif">{popularServices}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Popular</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-8 relative z-20">
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* SIDEBAR NAVIGATION */}
                <aside className="w-full lg:w-72 shrink-0 space-y-6">
                    {/* Search Box */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input 
                                type="text" 
                                placeholder="Search services..." 
                                className="pl-9 bg-slate-50 border-slate-200 focus:border-[#1a3c6e] focus:ring-[#1a3c6e]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Popular Toggle */}
                    <button
                        onClick={() => setShowPopularOnly(!showPopularOnly)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                            showPopularOnly 
                                ? 'bg-[#FF9933]/5 border-[#FF9933] text-[#FF9933]' 
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                    >
                        <div className="flex items-center gap-3">
                            <Star className={`w-5 h-5 ${showPopularOnly ? 'fill-current' : ''}`} />
                            <span className="font-semibold">Popular Services</span>
                        </div>
                        {showPopularOnly && <CheckCircle2 className="w-5 h-5" />}
                    </button>

                    {/* Desktop Category Menu */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hidden lg:block sticky top-24">
                        <div className="p-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-700 flex items-center gap-2">
                            <LayoutGrid className="w-4 h-4" /> Categories
                        </div>
                        <div className="p-2 space-y-1">
                            {categories.map((cat) => {
                                const Icon = getCategoryIcon(cat.id)
                                const isActive = activeTab === cat.id
                                const count = allServices.filter(s => cat.id === "all" || s.category === cat.id).length
                                return (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveTab(cat.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-left
                                            ${isActive 
                                                ? 'bg-[#1a3c6e] text-white shadow-md' 
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                                        `}
                                    >
                                        <div className={`p-1.5 rounded-md ${isActive ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <span className="flex-1">{cat.label}</span>
                                        <Badge variant="secondary" className={`text-xs ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                            {count}
                                        </Badge>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Mobile Horizontal Menu */}
                    <div className="lg:hidden">
                        <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
                             {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id)}
                                    className={`
                                        whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 border
                                        ${activeTab === cat.id 
                                            ? 'bg-[#1a3c6e] text-white border-[#1a3c6e]' 
                                            : 'bg-white text-slate-600 border-slate-200'}
                                    `}
                                >
                                    {cat.label}
                                </button>
                             ))}
                        </div>
                    </div>
                </aside>

                {/* MAIN CONTENT GRID */}
                <main className="flex-1">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 min-h-[600px]">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                            <h2 className="text-2xl font-bold text-slate-800 font-serif flex items-center gap-2">
                                {categories.find(c => c.id === activeTab)?.label}
                            </h2>
                            
                            <Badge variant="secondary" className="text-sm font-normal text-slate-600 bg-slate-100">
                                {filteredServices.length} {filteredServices.length === 1 ? 'Service' : 'Services'}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {filteredServices.length > 0 ? (
                                filteredServices.map((service) => (
                                    <div 
                                        key={service.id} 
                                        className="group rounded-xl border-2 border-slate-200 p-5 hover:border-[#1a3c6e] hover:shadow-lg transition-all cursor-pointer bg-white relative overflow-hidden"
                                        onClick={() => setSelectedService(service)}
                                    >
                                        {/* Popular Badge */}
                                        {service.popular && (
                                            <div className="absolute top-3 right-3">
                                                <Badge className="bg-[#FF9933] text-white text-[10px] px-2 py-0.5 border-none">
                                                    <TrendingUp className="w-3 h-3 mr-1" /> Popular
                                                </Badge>
                                            </div>
                                        )}
                                        
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-[#1a3c6e]/5 flex items-center justify-center text-[#1a3c6e] group-hover:scale-110 group-hover:bg-[#1a3c6e] group-hover:text-white transition-all">
                                                <service.icon className="w-6 h-6" />
                                            </div>
                                        </div>
                                        
                                        <h3 className="font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-[#1a3c6e] transition-colors text-lg">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">
                                            {service.desc}
                                        </p>

                                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                                <Clock className="w-3.5 h-3.5" />
                                                {service.time}
                                            </div>
                                            <span className="text-sm font-bold text-[#1a3c6e] group-hover:underline flex items-center gap-1">
                                                View <ArrowRight className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-16 text-center text-slate-400">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Search className="w-8 h-8" />
                                    </div>
                                    <p className="text-lg font-medium mb-2">No services found</p>
                                    <p className="text-sm mb-4">Try adjusting your search or filters</p>
                                    <Button variant="outline" onClick={() => {setSearchTerm(""); setActiveTab("all"); setShowPopularOnly(false)}}>
                                        Clear All Filters
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </main>

            </div>
        </div>

        {/* Premium Modal */}
        {selectedService && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 duration-200">
                    {/* Header with Tricolor */}
                    <div className="h-32 bg-gradient-to-br from-[#1a3c6e] to-[#132f57] relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 flex">
                            <div className="flex-1 bg-[#FF9933]" />
                            <div className="flex-1 bg-white" />
                            <div className="flex-1 bg-[#138808]" />
                        </div>
                        <button 
                            onClick={() => setSelectedService(null)}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    
                    <div className="px-8 pb-8 -mt-12 relative">
                        <div className="w-24 h-24 bg-white p-1.5 rounded-2xl shadow-xl mb-6">
                            <div className="w-full h-full bg-[#1a3c6e]/5 rounded-xl flex items-center justify-center text-[#1a3c6e]">
                                <selectedService.icon className="w-10 h-10" />
                            </div>
                        </div>
                        
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <Badge className="bg-[#1a3c6e]/10 text-[#1a3c6e] hover:bg-[#1a3c6e]/10 border-none">
                                    {categories.find(c => c.id === selectedService.category)?.label}
                                </Badge>
                                {selectedService.popular && (
                                    <Badge className="bg-[#FF9933]/10 text-[#FF9933] border-none">
                                        <Star className="w-3 h-3 mr-1 fill-current" /> Popular
                                    </Badge>
                                )}
                            </div>
                            <h3 className="text-3xl font-bold text-slate-900 font-serif mb-2">{selectedService.title}</h3>
                            <p className="text-slate-600 text-lg leading-relaxed">{selectedService.desc}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Processing Time</span>
                                 <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                                     <Clock className="w-5 h-5 text-[#1a3c6e]" /> {selectedService.time}
                                 </div>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Service Fee</span>
                                 <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                                     <Landmark className="w-5 h-5 text-[#138808]" /> ₹50 - ₹500
                                 </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-lg">
                                <FileText className="w-5 h-5 text-slate-500" /> Required Documents
                            </h4>
                            <ul className="space-y-3">
                                {selectedService.docs.map((doc: string, i: number) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                        <CheckCircle2 className="w-5 h-5 text-[#138808] shrink-0" />
                                        <span className="font-medium">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex gap-4">
                             <Button 
                                variant="outline" 
                                className="flex-1 h-12 border-2"
                                onClick={() => setSelectedService(null)}
                            >
                                Close
                            </Button>
                            <Button 
                                className="flex-[2] h-12 bg-[#1a3c6e] hover:bg-[#132f57] text-white text-base font-semibold"
                                onClick={() => window.location.href = selectedService.link}
                            >
                                Apply Online <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        )}

    </div>
  )
}
