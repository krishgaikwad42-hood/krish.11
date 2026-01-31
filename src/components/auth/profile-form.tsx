'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'

// Dummy Wards for MVP
const WARDS = [
    { id: 10, name: 'Ward 10 - Central' },
    { id: 11, name: 'Ward 11 - North' },
    { id: 12, name: 'Ward 12 - South (Demo)' },
    { id: 13, name: 'Ward 13 - East' },
]

const AREAS: Record<number, string[]> = {
    10: ['Sector 1', 'Sector 2', 'Market Area'],
    11: ['Sector 3', 'Sector 4', 'Industrial Area'],
    12: ['Sector 10', 'Sector 11', 'Sector 12', 'Main Road'],
    13: ['Sector 5', 'Sector 6'],
}

export function ProfileForm() {
  const [loading, setLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({
      name: '',
      email: '',
      ward: '12',
      area: '',
      preferred_language: 'en'
  })
  
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault()
      setLoading(true)
      
      try {
          const { data: { user }, error: userError } = await supabase.auth.getUser()
          if (userError || !user) throw new Error('No authenticated user found')

          const { error } = await supabase.from('profiles').insert({
              id: user.id,
              mobile: user.phone || '', // Should be available from auth
              name: formData.name,
              email: formData.email,
              ward: parseInt(formData.ward),
              area: formData.area,
              role: 'citizen',
              preferred_language: formData.preferred_language,
              status: 'active'
          })
          
          if (error) throw error
          
          // Redirect to dashboard
          router.push('/dashboard')
          router.refresh()
          
      } catch (error: any) {
          console.error(error)
          alert('Error updating profile: ' + error.message)
      } finally {
          setLoading(false)
      }
  }

  const selectedWard = parseInt(formData.ward)
  const availableAreas = AREAS[selectedWard] || []

  return (
    <form onSubmit={handleRegister} className="space-y-6">
       <div>
           <Label htmlFor="name">Full Name *</Label>
           <Input 
             id="name" 
             required 
             value={formData.name}
             onChange={e => setFormData({...formData, name: e.target.value})}
             placeholder="Ramesh Kumar"
             className="mt-1"
           />
       </div>

       <div>
           <Label htmlFor="email">Email Address (Optional)</Label>
           <Input 
             id="email" 
             type="email"
             value={formData.email}
             onChange={e => setFormData({...formData, email: e.target.value})}
             placeholder="ramesh@example.com"
             className="mt-1"
           />
       </div>

       <div>
           <Label htmlFor="ward">Select Ward *</Label>
           <select 
              id="ward"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
              value={formData.ward}
              onChange={e => {
                  setFormData(prev => ({ 
                      ...prev, 
                      ward: e.target.value,
                      area: '' // specific area reset
                  }))
              }}
           >
              {WARDS.map(w => (
                  <option key={w.id} value={w.id}>{w.name}</option>
              ))}
           </select>
       </div>

       <div>
           <Label htmlFor="area">Select Area / Locality *</Label>
           <select 
              id="area"
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
              value={formData.area}
              onChange={e => setFormData({...formData, area: e.target.value})}
           >
              <option value="">Select Area</option>
              {availableAreas.map(a => (
                  <option key={a} value={a}>{a}</option>
              ))}
           </select>
       </div>
       
       <div>
           <Label>Preferred Language</Label>
           <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input 
                    type="radio" 
                    name="lang" 
                    value="en"
                    checked={formData.preferred_language === 'en'}
                    onChange={e => setFormData({...formData, preferred_language: 'en'})}
                  /> English
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input 
                    type="radio" 
                    name="lang" 
                    value="hi"
                    checked={formData.preferred_language === 'hi'}
                    onChange={e => setFormData({...formData, preferred_language: 'hi'})}
                  /> Hindi (हिन्दी)
              </label>
           </div>
       </div>

       <Button type="submit" className="w-full" disabled={loading}>
           {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
           Complete Registration
       </Button>
    </form>
  )
}
