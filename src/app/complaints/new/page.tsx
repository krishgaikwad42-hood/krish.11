import { Suspense } from "react"
import { ComplaintForm } from "@/components/complaints/complaint-form"
import { Loader2, ArrowLeft } from "lucide-react"
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function NewComplaintPage() {
  const supabase = createClient()
  const { data: { user }, error } = await (await supabase).auth.getUser()

  if (error || !user) {
    redirect('/login?next=/complaints/new')
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
       {/* Official Header */}
       <div className="bg-blue-900 text-white py-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2613&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <Link href="/services" className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
                </Link>
                <div className="max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Register New Complaint</h1>
                    <p className="text-xl text-blue-100 leading-relaxed">
                        Submit your grievance details below. Our digital system ensures it is automatically routed to the relevant department immediately.
                    </p>
                </div>
            </div>
       </div>

       <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-4xl">
              <div className="p-1 bg-gradient-to-r from-orange-500 via-white to-green-500 opacity-80"></div>
              <div className="p-8 md:p-10">
                  <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="animate-spin h-8 w-8 text-blue-600" /></div>}>
                     <ComplaintForm />
                  </Suspense>
              </div>
          </div>
          
          <div className="mt-8 text-center text-slate-500 text-sm max-w-2xl mx-auto">
             For any urgent emergencies (Fire, Flood, Major Accidents), please do not use this form. 
             <br /> Call our 24/7 Control Room Helplines immediately.
          </div>
       </div>
    </div>
  )
}
