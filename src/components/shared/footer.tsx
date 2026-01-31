import Link from "next/link"
import { Building2, Facebook, Twitter, Phone, Mail, MapPin, Globe, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 font-light">
      {/* Top Bar with Govt Links */}
      <div className="border-b border-slate-800 bg-slate-950/50">
        <div className="container mx-auto px-4 md:px-12 py-3 flex flex-wrap justify-between items-center text-xs text-slate-400 gap-4">
            <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">Maharashtra Govt</a>
                <a href="#" className="hover:text-white transition-colors">National Portal</a>
                <a href="#" className="hover:text-white transition-colors">Digital India</a>
            </div>
            <div className="flex gap-4">
                <span>Accessibility</span>
                <span>Privacy Policy</span>
                <span>Terms of Use</span>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center p-1">
                  <Building2 className="text-blue-900 w-6 h-6" />
               </div>
               <div>
                  <h3 className="text-white font-bold text-lg leading-none">Vasai Virar City</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Municipal Corporation</p>
               </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              The official civic portal for Ward 12. Committed to transparency, efficiency, and citizen-centric governance. 
              Connecting you directly with your elected representatives and administrative services.
            </p>
            <div className="flex gap-3 pt-2">
               <a href="#" className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                 <Facebook className="h-4 w-4" />
               </a>
               <a href="#" className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                 <Twitter className="h-4 w-4" />
               </a>
               <a href="#" className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all">
                 <Linkedin className="h-4 w-4" />
               </a>
               <a href="#" className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                 <Youtube className="h-4 w-4" />
               </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg border-b border-orange-500/30 pb-2 w-fit">Quick Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/complaints/new" className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-500">&rsaquo;</span> Register Complaint</Link></li>
              <li><Link href="/complaints/track" className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-500">&rsaquo;</span> Track Status</Link></li>
              <li><Link href="/services/water" className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-500">&rsaquo;</span> Water Tax Payment</Link></li>
              <li><Link href="/services/scert" className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-500">&rsaquo;</span> Birth/Death Certificate</Link></li>
              <li><Link href="/tenders" className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-500">&rsaquo;</span> Active Tenders</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg border-b border-orange-500/30 pb-2 w-fit">Contact Office</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                   Ward Office No. 12,<br />
                   Vasant Nagari, Sector 2,<br />
                   Vasai East, 401208
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <span>+91 1800-233-5678 (Toll Free)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <span>helpdesk@vvcmc.in</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-orange-500 shrink-0" />
                <span>www.vvcmc.in</span>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter / Map */}
          <div className="space-y-6">
             <h3 className="text-white font-bold text-lg border-b border-orange-500/30 pb-2 w-fit">Locate Us</h3>
             {/* Map Placeholder */}
             <div className="w-full aspect-video bg-slate-800 rounded-lg overflow-hidden relative border border-slate-700 hover:border-orange-500 transition-colors group cursor-pointer">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-slate-600 group-hover:text-orange-500 transition-colors" />
                 </div>
                 <div className="absolute bottom-0 inset-x-0 bg-black/60 text-xs text-center py-1 backdrop-blur-sm">
                    View on Google Maps
                 </div>
             </div>
             
             <div className="pt-2 text-xs text-slate-500">
                <p>Office Hours: Mon-Fri, 9:30 AM - 6:00 PM</p>
                <p>Closed on Public Holidays</p>
             </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="container mx-auto px-4 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
           <div>
             &copy; {new Date().getFullYear()} Vasai Virar City Municipal Corporation. All rights reserved.
           </div>
           <div>
             Designed & Developed for <span className="text-slate-300">Smart City Initiative</span>
           </div>
        </div>
      </div>
    </footer>
  )
}
