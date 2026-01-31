'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
// Tabs import removed
import { Loader2, Shield } from 'lucide-react'

// Tabs removed


// I will implement a simplified tab UI manually for now inside the component to avoid complexity
// Or I can just install tabs. Tabs are nice.
// Let's stick to a simple state toggle for "Citizen" vs "Authority".

export function OTPLoginForm() {
  const [mobile, setMobile] = React.useState('')
  const [otp, setOtp] = React.useState('')
  const [step, setStep] = React.useState<'PHONE' | 'OTP'>('PHONE')
  const [isLoading, setIsLoading] = React.useState(false)
  const [role, setRole] = React.useState<'citizen' | 'authority'>('citizen')
  const [error, setError] = React.useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  async function handleSendOTP(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    
    try {
        const { error } = await supabase.auth.signInWithOtp({
            phone: mobile.startsWith('+91') ? mobile : `+91${mobile}`,
        })
        
        if (error) {
             // Fallback for dev: if SMS is not configured, Supabase local dev or some setups fail.
             // I will display the error.
             throw error
        }
        setStep('OTP')
    } catch (err: any) {
        setError(err.message)
    } finally {
        setIsLoading(false)
    }
  }

  async function handleVerifyOTP(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
        const { error: authError } = await supabase.auth.verifyOtp({
            phone: mobile.startsWith('+91') ? mobile : `+91${mobile}`,
            token: otp,
            type: 'sms',
        })

        if (authError) throw authError
        
        // Login successful, check profile
        // Refetch user to be sure
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user) {
             // Check if profile exists
             const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
             
             if (!profile) {
                 // New user -> Profile completion
                 router.push('/register/profile')
             } else {
                 if (profile.role === 'authority' || profile.role === 'admin') {
                     router.push('/dashboard/authority')
                 } else {
                     router.push('/dashboard')
                 }
                 router.refresh()
             }
        }
    } catch (err: any) {
        setError(err.message)
    } finally {
        setIsLoading(false)
    }
  }

  return (
    <div className='w-full'>
       {step === 'PHONE' ? (
           <form onSubmit={handleSendOTP} className="space-y-6">
               <div className="flex justify-start mb-8 gap-4 border-b border-slate-100 pb-4">
                    <button
                        type="button"
                        onClick={() => setRole('citizen')}
                        className={`text-sm font-semibold pb-1 border-b-2 transition-all ${role === 'citizen' ? 'text-orange-600 border-orange-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                    >
                        Citizen Login
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('authority')}
                        className={`text-sm font-semibold pb-1 border-b-2 transition-all ${role === 'authority' ? 'text-orange-600 border-orange-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                    >
                        Authority Login
                    </button>
               </div>

               <div>
                   <Label htmlFor="mobile" className="text-slate-700 font-medium">Mobile Number</Label>
                   <div className="mt-2 flex gap-3">
                       <Input disabled value="+91" className="w-16 text-center bg-slate-50 font-bold text-slate-600 border-slate-200" />
                       <Input 
                          id="mobile" 
                          placeholder="98765XXXXX" 
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          required
                          className="flex-1 h-11 border-slate-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 font-medium text-lg tracking-wide"
                       />
                   </div>
                   <p className="text-xs text-slate-500 mt-2">
                       We will send a 6-digit OTP for verification.
                   </p>
               </div>

               {error && (
                   <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2">
                       <div className="w-1.5 h-1.5 rounded-full bg-red-500" /> {error}
                   </div>
               )}

               <Button type="submit" className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg shadow-lg hover:shadow-orange-600/20 transition-all rounded-xl mt-4" disabled={isLoading || mobile.length < 10}>
                   {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                   Send OTP
               </Button>
           </form>
       ) : (
           <form onSubmit={handleVerifyOTP} className="space-y-6">
               <div className="text-center mb-8">
                   <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                       <Shield className="w-6 h-6" />
                   </div>
                   <h3 className="text-xl font-bold text-slate-900">Verify OTP</h3>
                   <p className="text-sm text-slate-500 mt-1">Enter the code sent to <span className="font-semibold text-slate-900">+91 {mobile}</span></p>
               </div>

               <div>
                   <Input 
                      id="otp" 
                      placeholder="• • • • • •" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      required
                      className="h-14 text-center text-3xl tracking-[1em] font-bold border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 rounded-xl"
                      maxLength={6}
                   />
               </div>

               {error && (
                   <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center">
                       {error}
                   </div>
               )}

               <Button type="submit" className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-lg shadow-lg hover:shadow-green-600/20 transition-all rounded-xl" disabled={isLoading || otp.length < 6}>
                   {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                   Verify & Login
               </Button>
               
               <div className="text-center pt-2">
                   <button type="button" onClick={() => setStep('PHONE')} className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">
                       Changed your mind? <span className="underline">Use a different number</span>
                   </button>
               </div>
           </form>
       )}
    </div>
  )
}
