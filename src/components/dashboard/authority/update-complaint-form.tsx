'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'

export function UpdateComplaintForm({ 
    complaintId, 
    currentStatus 
}: { 
    complaintId: string, 
    currentStatus: string 
}) {
    const [status, setStatus] = React.useState(currentStatus)
    const [remarks, setRemarks] = React.useState('')
    const [loading, setLoading] = React.useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        
        try {
             const { data: { user } } = await supabase.auth.getUser()
             
             // 1. Update Complaint Status
             const updates: Record<string, any> = {
                 status: status,
                 updated_at: new Date().toISOString()
             }
             
             if (status === 'resolved') {
                 updates.resolved_at = new Date().toISOString()
             }

             const { error } = await supabase.from('complaints').update(updates).eq('id', complaintId)
             if (error) throw error

             // 2. Add Timeline Entry
             const { error: timelineError } = await supabase.from('complaint_timeline').insert({
                 complaint_id: complaintId,
                 status: status,
                 updated_by: user?.id,
                 remarks: remarks,
                 // photos: [] // TODO: Add resolution proof upload
             })
             
             if (timelineError) throw timelineError

             router.refresh()
             setRemarks('')
             alert('Complaint updated successfully')

        } catch (error: unknown) {
             const message = error instanceof Error ? error.message : 'An unknown error occurred'
             alert('Error: ' + message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleUpdate} className="space-y-4">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                 {['pending', 'acknowledged', 'in_progress', 'resolved', 'rejected'].map((s) => (
                     <label key={s} className={`
                        flex items-center justify-center p-2 rounded border cursor-pointer text-sm font-medium transition-all
                        ${status === s 
                           ? 'bg-primary text-white border-primary ring-2 ring-primary/20' 
                           : 'bg-white hover:bg-slate-50 text-gray-700'}
                     `}>
                         <input 
                            type="radio" 
                            name="status" 
                            value={s} 
                            checked={status === s}
                            onChange={(e) => setStatus(e.target.value)}
                            className="hidden"
                         />
                         <span className="capitalize">{s.replace('_', ' ')}</span>
                     </label>
                 ))}
             </div>

             <div>
                 <Label htmlFor="remarks">Remarks / Action Taken</Label>
                 <Textarea 
                     id="remarks" 
                     placeholder="Describe the action taken or reason for status change..."
                     className="mt-1"
                     value={remarks}
                     onChange={(e) => setRemarks(e.target.value)}
                     required
                 />
             </div>

             <Button type="submit" disabled={loading || (status === currentStatus && !remarks)}>
                 {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                 Update Status
             </Button>
        </form>
    )
}
