import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Bell, Phone, Shield, Flame, HeartPulse, AlertTriangle, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <div className="relative flex flex-col font-sans">
        {/* Top Tricolor Strip */}
        <div className="flex h-1.5 w-full relative z-30 shadow-sm">
            <div className="h-full w-1/3 bg-[#FF9933]" />
            <div className="h-full w-1/3 bg-white" />
            <div className="h-full w-1/3 bg-[#138808]" />
        </div>

        {/* Top Bar: Ticker + Emergency Hub */}
        <div className="bg-slate-50 border-b border-slate-200 text-slate-700 py-0 relative z-40 shadow-sm flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            {/* Left: Ticker Analysis */}
            <div className="flex-1 flex items-center px-4 py-2 overflow-hidden">
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1.5 shrink-0 uppercase tracking-wide mr-4">
                    <Bell className="w-3 h-3" /> Updates
                </span>
                <div className="flex-1 overflow-hidden relative h-5 items-center mask-linear-fade">
                    <div className="text-xs font-medium whitespace-nowrap animate-marquee absolute top-0.5 font-sans text-slate-600">
                        <span className="mx-4">&bull;</span> MC wins Best Smart City Initiative Award 
                        <span className="mx-4 text-orange-600">&bull;</span> New Water Connection Application Now Online 
                        <span className="mx-4 text-green-600">&bull;</span> Property Tax Payment Deadline Extended 
                        <span className="mx-4 text-blue-600">&bull;</span> Ward 12 Cleanliness Drive this Sunday
                    </div>
                </div>
            </div>

            {/* Right: Emergency Hub Dropdown */}
            <div className="relative group shrink-0">
                <button className="flex items-center gap-2 px-6 py-2 bg-red-50 hover:bg-red-100 text-red-700 transition-colors w-full md:w-auto justify-center">
                    <div className="p-1 bg-red-600 rounded-full text-white animate-pulse">
                        <Phone className="w-3 h-3" />
                    </div>
                    <div className="text-left flex flex-col leading-none">
                        <span className="text-[10px] font-bold opacity-70 uppercase tracking-wider">Emergency</span>
                        <span className="text-sm font-bold font-serif">Helplines</span>
                    </div>
                    <ChevronDown className="w-4 h-4 ml-1 opacity-50 group-hover:translate-y-0.5 transition-transform" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute top-full right-0 w-full md:w-72 bg-white border border-slate-200 shadow-xl rounded-b-lg overflow-hidden hidden group-hover:block animate-in slide-in-from-top-2 duration-200">
                    <div className="p-3 bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                        Quick Assistance
                    </div>
                    <div className="grid grid-cols-1 divide-y divide-slate-100">
                        <a href="tel:1916" className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <AlertTriangle className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Civic Helpline</p>
                                <p className="text-xs text-slate-500">Water, Drainage, Roads</p>
                            </div>
                            <span className="ml-auto text-lg font-bold text-blue-600 font-serif">1916</span>
                        </a>

                        <a href="tel:100" className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                <Shield className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Police Control</p>
                                <p className="text-xs text-slate-500">Emergency, Crime</p>
                            </div>
                            <span className="ml-auto text-lg font-bold text-red-600 font-serif">100</span>
                        </a>

                        <a href="tel:101" className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                <Flame className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Fire Brigade</p>
                                <p className="text-xs text-slate-500">Fire, Rescue</p>
                            </div>
                            <span className="ml-auto text-lg font-bold text-orange-600 font-serif">101</span>
                        </a>
                        
                        <a href="tel:108" className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                <HeartPulse className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Ambulance</p>
                                <p className="text-xs text-slate-500">Medical Emergency</p>
                            </div>
                            <span className="ml-auto text-lg font-bold text-green-600 font-serif">108</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {/* Hero Section with Official Overlay Style */}
        <section className="relative min-h-[600px] flex items-center overflow-hidden">
            
            {/* Background Image - Gateway of India, Mumbai */}
            <div className="absolute inset-0 z-0">
               {/* Gateway of India - Iconic Mumbai landmark */}
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=2535&auto=format&fit=crop')] bg-cover bg-center" />
            </div>

            {/* Premium Gradient Overlay - White/Cream to Transparent (Faded Effect) */}
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-50/98 via-slate-50/90 to-slate-50/30" />

            {/* Pattern Overlay - Very Subtle Texture for 'Government Paper' feel */}
            <div className="absolute inset-0 z-10 opacity-[0.4] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply" />


            {/* Content Container */}
            <div className="container mx-auto px-4 md:px-6 relative z-20 pt-12 pb-16">
                <div className="max-w-3xl">
                    
                    {/* Official Badge - Modern & Clean */}
                    <div className="flex items-center gap-4 mb-8 group cursor-default">
                        {/* Emblem */}
                        <div className="w-16 h-16 relative filter drop-shadow-sm transition-transform group-hover:scale-105 duration-500">
                             {/* eslint-disable-next-line @next/next/no-img-element */}
                             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1024px-Emblem_of_India.svg.png" alt="Satyamev Jayate" className="w-full h-full object-contain" />
                        </div>
                        
                        {/* Divider */}
                        <div className="h-12 w-px bg-slate-300" />
                        
                        {/* Text */}
                        <div className="flex flex-col">
                            <span className="text-xs uppercase tracking-[0.2em] text-[#FF9933] font-bold">Government of Maharashtra</span>
                            <span className="text-2xl font-serif font-bold text-slate-800 leading-none mt-0.5">Vasai Virar</span>
                            <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mt-1">Municipal Corporation</span>
                        </div>
                    </div>

                    {/* Headline - Deep Navy for Authority */}
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 font-serif drop-shadow-sm">
                        Service to the Nation, <br/>
                        <span className="relative">
                            Civic Excellence.
                            {/* Decorative Underline */}
                            <span className="absolute -bottom-2 left-0 w-1/3 h-1.5 bg-[#138808] rounded-full" />
                        </span>
                    </h1>

                    {/* Subheadline - Professional Tone */}
                    <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mb-10 font-light border-l-4 border-[#FF9933] pl-6 bg-white/50 py-2 backdrop-blur-sm rounded-r-lg">
                        The official digital portal for grievance redressal, tax payments, 
                        and development tracking. Transparent, Efficient, and Citizen-Centric.
                    </p>

                    {/* Action Hub - Card Style */}
                    <div className="flex flex-wrap items-center gap-4 mb-12">
                        <Link href="/services">
                            <Button className="h-14 px-8 bg-[#1a3c6e] hover:bg-[#132f57] text-white text-lg font-medium rounded-sm shadow-lg shadow-blue-900/20 transition-all flex items-center gap-3">
                                Online Services <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                        
                        <Link href="/complaints/new">
                            <Button variant="outline" className="h-14 px-8 bg-white hover:bg-orange-50 text-[#FF9933] border-[#FF9933] border-2 text-lg font-bold rounded-sm shadow-sm transition-all flex items-center gap-3 hover:shadow-md">
                                <FileText className="w-5 h-5" /> File a Complaint
                            </Button>
                        </Link>
                    </div>

                </div>
            </div>

            {/* Right Side - "Digital India" Graphic styling */}
            <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-1/3 z-20">
                 {/* Decorative Slant */}
                 <div className="absolute inset-0 bg-gradient-to-l from-slate-900/20 to-transparent" />
            </div>
            
        </section>
    </div>
  )
}
