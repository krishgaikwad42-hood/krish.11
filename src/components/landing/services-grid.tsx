import { 
  AlertTriangle, 
  Droplets, 
  Trash2, 
  Waves, 
  Lightbulb, 
  Construction, 
  PawPrint,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Users,
  Smartphone,
  FileText,
  ArrowRight
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: AlertTriangle,
    title: "Road Maintenance",
    desc: "Potholes, Resurfacing, Footpaths",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "group-hover:border-orange-200",
    href: "/complaints/new?category=road"
  },
  {
    icon: Droplets,
    title: "Water Supply",
    desc: "No Water, Leakage, Contamination",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "group-hover:border-blue-200",
    href: "/complaints/new?category=water"
  },
  {
    icon: Trash2,
    title: "Garbage & Waste",
    desc: "Collection, Dumping, Cleaning",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "group-hover:border-green-200",
    href: "/complaints/new?category=garbage"
  },
  {
    icon: Waves,
    title: "Drainage & Sewage",
    desc: "Blockage, Overflow, Cleaning",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "group-hover:border-cyan-200",
    href: "/complaints/new?category=drainage"
  },
  {
    icon: Lightbulb,
    title: "Street Lights",
    desc: "Not Working, New Installation",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "group-hover:border-yellow-200",
    href: "/complaints/new?category=lights"
  },
  {
    icon: Construction,
    title: "Illegal Construction",
    desc: "Encroachment, Unauthorized Work",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "group-hover:border-red-200",
    href: "/complaints/new?category=construction"
  },
  {
    icon: PawPrint,
    title: "Animal Control",
    desc: "Stray Dogs, Cattle Nuisance",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "group-hover:border-purple-200",
    href: "/complaints/new?category=animals"
  },
  {
    icon: MoreHorizontal,
    title: "Other Services",
    desc: "Gardens, Tax, Licenses etc.",
    color: "text-gray-600",
    bg: "bg-gray-50",
    border: "group-hover:border-gray-200",
    href: "/complaints/new?category=other"
  },
]

const stats = [
    { label: "Complaints Resolved", value: "12,450+", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100" },
    { label: "Avg. Resolution Time", value: "24 Hrs", icon: Clock, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Active Citizens", value: "45,000+", icon: Users, color: "text-orange-600", bg: "bg-orange-100" },
]

export function ServicesGrid() {
  return (
    <section className="py-12 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[100px] opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full blur-[100px] opacity-50 -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section with Stats */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    Citizen Services Portal
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                    Report Issues directly to <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-500">
                        Ward Authority
                    </span>
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                    Select a category below to register your complaint. Our digital system ensures it is automatically routed to the concerned department engineer for immediate action.
                </p>
                
                {/* How it works mini-steps */}
                <div className="pt-4 flex items-center gap-8 text-sm font-medium text-slate-700">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center text-orange-600 font-bold">1</div>
                        Choose Service
                    </div>
                    <div className="w-8 h-px bg-slate-200"></div>
                     <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center text-orange-600 font-bold">2</div>
                        Fill Details
                    </div>
                    <div className="w-8 h-px bg-slate-200"></div>
                     <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center text-orange-600 font-bold">3</div>
                        Get Resolved
                    </div>
                </div>
            </div>

            {/* Impact Stats Cards (Right Side of Header) */}
            <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3">
                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                         <CheckCircle2 className="w-5 h-5" />
                     </div>
                     <div>
                         <div className="text-3xl font-bold text-slate-900">12,450+</div>
                         <div className="text-sm text-slate-500 font-medium">Complaints Solved</div>
                     </div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3">
                     <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                         <Clock className="w-5 h-5" />
                     </div>
                     <div>
                         <div className="text-3xl font-bold text-slate-900">24 Hrs</div>
                         <div className="text-sm text-slate-500 font-medium">Avg. Response Time</div>
                     </div>
                 </div>
                 <div className="sm:col-span-2 bg-gradient-to-r from-blue-900 to-slate-900 p-6 rounded-2xl shadow-lg flex items-center justify-between text-white relative overflow-hidden group cursor-pointer">
                     <div className="relative z-10">
                         <div className="text-sm font-medium text-blue-200 mb-1">Download Mobile App</div>
                         <div className="text-xl font-bold">Report on the Go</div>
                     </div>
                     <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center group-hover:bg-white/20 transition-colors z-10">
                         <Smartphone className="w-6 h-6" />
                     </div>
                     {/* decorative circles */}
                     <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
                 </div>
            </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <Link key={index} href={service.href} className="group">
              <Card className={`h-full border-slate-200 ${service.border} hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 p-6 flex flex-col bg-white group-hover:-translate-y-1 relative overflow-hidden`}>
                
                {/* Hover Gradient Overlay */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity ${service.bg.replace('50', '500')}`}></div>

                <div className="flex items-start justify-between mb-4">
                     <div className={`p-3 rounded-xl ${service.bg} group-hover:scale-110 transition-transform duration-300`}>
                        <service.icon className={`h-6 w-6 ${service.color}`} />
                     </div>
                     <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                         <ArrowRight className="w-4 h-4 text-slate-400" />
                     </div>
                </div>
                
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors mb-2">
                  {service.title}
                </h3>
                
                <p className="text-sm text-slate-500 leading-snug">
                  {service.desc}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Report Issue</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Emergency / Help Banner */}
        <div className="mt-16 bg-white rounded-2xl border border-red-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
            <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-600 shrink-0 animate-pulse">
                    <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Emergency & Disaster Management</h3>
                    <p className="text-slate-500">For fire, flood, or major accidents, call our 24/7 dedicated helpline.</p>
                </div>
            </div>
            <div className="flex items-center gap-4 relative z-10">
                <div className="text-right hidden sm:block">
                    <div className="text-sm font-medium text-slate-500">Toll Free Number</div>
                    <div className="text-2xl font-bold text-red-600">1800-123-4567</div>
                </div>
                <Button variant="destructive" className="h-12 px-6 rounded-lg text-base shadow-red-200 shadow-lg">
                    Call Emergency
                </Button>
            </div>
        </div>

      </div>
    </section>
  )
}
