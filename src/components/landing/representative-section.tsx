import { Button } from "@/components/ui/button"
import { Users, Phone, Mail, MapPin, Quote } from "lucide-react"
import Link from "next/link"

export function RepresentativeSection() {
  return (
    <section className="py-12 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-collg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Visual Side */}
          <div className="w-full lg:w-1/2 relative">
             <div className="relative z-10 bg-white p-2 rounded-2xl shadow-xl transform rotate-1 hover:rotate-0 transition-all duration-500">
                <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 to-slate-300 rounded-xl overflow-hidden relative group">
                   {/* Placeholder for actual photo */}
                   <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                      <Users className="w-32 h-32 text-slate-300" />
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-semibold">Served since 2024</p>
                      <p className="text-sm opacity-90">Committed to Ward 12 Development</p>
                   </div>
                </div>
             </div>
             {/* Backdrops */}
             <div className="absolute inset-0 bg-orange-500/10 transform -rotate-2 rounded-2xl scale-[1.02] -z-10" />
             <div className="absolute inset-0 bg-blue-900/5 transform rotate-3 rounded-2xl scale-[1.02] -z-20" />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 space-y-8">
             <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
                   Ward Representative
                </div>
                <h2 className="text-4xl font-bold text-slate-900 font-display">
                  Meet Your <span className="text-orange-600">Nagarsevak</span>
                </h2>
                <h3 className="text-2xl font-semibold text-slate-700">
                   Shri. Rajesh Kumar Sharma
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                   Dedicated to the progress of Ward 12. Working tirelessly to ensure clean roads, regular water supply, and efficient civic services for every citizen.
                </p>
             </div>

             <div className="relative bg-white border-l-4 border-orange-500 p-6 rounded-r-xl shadow-sm">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-orange-100" />
                <p className="text-slate-700 italic text-lg relative z-10">
                   &ldquo;My Ward, My Pride is not just a slogan, it's a commitment. Together, let's build a model ward that sets an example for the entire city.&rdquo;
                </p>
             </div>

             <div className="flex flex-wrap gap-4">
                <Button className="h-12 px-6 bg-blue-900 hover:bg-blue-800 text-white rounded-lg shadow-md">
                   <Phone className="w-4 h-4 mr-2" /> Contact Office
                </Button>
                <Button variant="outline" className="h-12 px-6 border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg">
                   View Full Profile <Users className="w-4 h-4 ml-2" />
                </Button>
             </div>
             
             {/* Quick Contact Info */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm text-slate-500 border-t border-slate-200">
                <div className="flex items-center gap-2">
                   <MapPin className="w-4 h-4 text-orange-500" />
                   <span>Vasant Vihar, Sector 10</span>
                </div>
                <div className="flex items-center gap-2">
                   <Mail className="w-4 h-4 text-orange-500" />
                   <span>rajesh.sharma@vvcmc.in</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  )
}
