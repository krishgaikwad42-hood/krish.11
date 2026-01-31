import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { Button } from "@/components/ui/button"
import { Menu, User, Bell } from "lucide-react"

export async function Navbar() {
  const supabase = createClient()
  const {
    data: { user },
  } = await (await supabase).auth.getUser()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">
      <div className="container mx-auto px-4 md:px-6 flex h-20 items-center justify-between">
        
        {/* Branding / Logo Area */}
        <div className="flex items-center gap-3">
           {/* Emblem/Logo Placeholder - simulating the govt seal */}
           <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-green-600 rounded-full p-0.5 shadow-md flex items-center justify-center">
              <div className="bg-white h-full w-full rounded-full flex items-center justify-center">
                 <span className="font-bold text-lg text-blue-900 leading-none">VV</span>
              </div>
           </div>
           
           <div className="flex flex-col">
              <Link href="/" className="text-lg md:text-xl font-bold tracking-tight text-blue-900 leading-none">
                Vasai Virar City
              </Link>
              <span className="text-xs md:text-sm font-medium text-orange-600 tracking-wide uppercase">
                Municipal Corporation
              </span>
           </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-orange-600 transition-colors font-semibold">
            Home
          </Link>
          <Link href="/services" className="hover:text-orange-600 transition-colors">
            Services
          </Link>
          <Link href="/departments" className="hover:text-orange-600 transition-colors">
            Departments
          </Link>
          <Link href="/blogs" className="hover:text-orange-600 transition-colors">
            Media & News
          </Link>
          <Link href="/contact" className="hover:text-orange-600 transition-colors">
            Contact Us
          </Link>
        </nav>

        {/* Actions Area */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 border rounded px-2 py-1 cursor-pointer hover:bg-slate-100">
                A+
            </span>
            <span className="text-xs font-bold text-slate-500 border rounded px-2 py-1 cursor-pointer hover:bg-slate-100">
                A-
            </span>
            <div className="h-4 w-px bg-slate-300 mx-1" />
            
            {user ? (
               <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2 text-blue-900 hover:text-orange-600 hover:bg-orange-50">
                    <User className="h-4 w-4" />
                    <span className="hidden lg:inline">My Profile</span>
                  </Button>
                </Link>
                 <form action="/auth/signout" method="post">
                    <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700">Logout</Button>
                 </form>
               </div>
            ) : (
              <Link href="/login">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-md rounded-lg">
                   Citizen Login
                </Button>
              </Link>
            )}
          </div>

          <Button variant="ghost" size="icon" className="md:hidden text-blue-900">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
