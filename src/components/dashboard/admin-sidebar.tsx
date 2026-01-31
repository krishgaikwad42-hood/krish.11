'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  BarChart, 
  Users, 
  Building2, 
  Settings, 
  LogOut,
  ShieldAlert
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'

const navItems = [
    { href: '/admin', label: 'Overview', icon: BarChart },
    { href: '/admin/users', label: 'User Management', icon: Users },
    { href: '/admin/departments', label: 'Departments', icon: Building2 },
    { href: '/admin/settings', label: 'System Settings', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const supabase = createClient()

  const handleLogout = async () => {
      await supabase.auth.signOut()
      window.location.href = '/'
  }

  return (
    <div className="hidden border-r bg-slate-900 text-slate-100 md:block w-[240px] flex-col h-[calc(100vh-4rem)] sticky top-16">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex-1 overflow-auto py-2">
          <div className="px-4 py-2 mb-2 flex items-center gap-2 text-red-400">
            <ShieldAlert className="h-4 w-4" />
            <h2 className="text-xs uppercase font-bold tracking-wider">
                Admin Console
            </h2>
          </div>
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4 space-y-1">
             {navItems.map((item) => {
               const isActive = pathname === item.href
               return (
                 <Link
                   key={item.href}
                   href={item.href}
                   className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-white ${isActive ? 'bg-primary text-white' : 'text-slate-400'}`}
                 >
                   <item.icon className="h-4 w-4" />
                   {item.label}
                 </Link>
               )
             })}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t border-slate-800">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800" onClick={handleLogout}>
                <LogOut className="h-4 w-4" /> Log out
            </Button>
        </div>
      </div>
    </div>
  )
}
