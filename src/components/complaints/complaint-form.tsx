'use client'

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import Image from 'next/image'
import { Label } from '@/components/ui/label'
import { Loader2, Upload, X, MapPin, AlertCircle, Trash2, Camera, Check, Info } from 'lucide-react'
import { Badge } from "@/components/ui/badge"

const CATEGORIES = [
    { value: 'road', label: 'Road Issues (Potholes, Repair)' },
    { value: 'water', label: 'Water Supply & Quality' },
    { value: 'garbage', label: 'Garbage Collection & Hygiene' },
    { value: 'drainage', label: 'Drainage & Sewage Blockage' },
    { value: 'lights', label: 'Street Lights Maintenance' },
    { value: 'construction', label: 'Illegal Construction' },
    { value: 'animals', label: 'Stray Animals Nuisance' },
    { value: 'health', label: 'Public Health & Sanitation' },
    { value: 'other', label: 'Other Civic Grievances' },
]

export function ComplaintForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const supabase = createClient()
    
    const categoryParam = searchParams.get('category')
    
    const [loading, setLoading] = React.useState(false)
    const [userProfile, setUserProfile] = React.useState<any>(null)
    const [formData, setFormData] = React.useState({
        category: categoryParam || '',
        area: '',
        address: '',
        description: '',
        priority: 'normal'
    })
    const [files, setFiles] = React.useState<File[]>([])
    const [uploading, setUploading] = React.useState(false)

    React.useEffect(() => {
        async function fetchProfile() {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
                if (profile) {
                    setUserProfile(profile)
                    if (profile.area) {
                        setFormData(prev => ({ ...prev, area: profile.area }))
                    }
                }
            }
        }
        fetchProfile()
    }, [])

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
           const selectedFiles = Array.from(e.target.files).slice(0, 3)
           setFiles(prev => [...prev, ...selectedFiles].slice(0, 3))
        }
    }

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Action requires authentication')

            let photoUrls: string[] = []
            if (files.length > 0) {
                setUploading(true)
                for (const file of files) {
                    const fileExt = file.name.split('.').pop()
                    const fileName = `${Math.random()}.${fileExt}`
                    const filePath = `${user.id}/${fileName}`
                    
                    const { error: uploadError } = await supabase.storage
                        .from('complaint-images')
                        .upload(filePath, file)
                    
                    if (uploadError) throw uploadError
                    
                    const { data: { publicUrl } } = supabase.storage
                        .from('complaint-images')
                        .getPublicUrl(filePath)
                    
                    photoUrls.push(publicUrl)
                }
                setUploading(false)
            }
            
            const { error } = await supabase.from('complaints').insert({
                citizen_id: user.id,
                category: formData.category,
                ward: userProfile?.ward || 'Unassigned',
                area: formData.area,
                location_address: formData.address,
                description: formData.description,
                priority: formData.priority,
                photos: photoUrls,
                status: 'pending',
            })

            if (error) throw error

            router.push('/dashboard')
            router.refresh()

        } catch (error: any) {
            console.error(error)
            alert('Error submitting complaint: ' + error.message)
        } finally {
            setLoading(false)
            setUploading(false)
        }
    }

    return (
       <form onSubmit={handleSubmit} className="space-y-8">
           
           {/* Section 1: Classification */}
           <div className="space-y-5">
               <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                   <div className="bg-blue-100 p-1.5 rounded-full text-blue-600">
                       <AlertCircle className="w-4 h-4" />
                   </div>
                   <h3 className="font-semibold text-slate-800">1. Complaint Classification</h3>
               </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="category" className="text-slate-700 font-medium">Category *</Label>
                        <div className="relative mt-2">
                             <select 
                                id="category"
                                required
                                className="flex h-12 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none"
                                value={formData.category}
                                onChange={e => setFormData({...formData, category: e.target.value})}
                            >
                                <option value="">Select the type of issue...</option>
                                {CATEGORIES.map(c => (
                                    <option key={c.value} value={c.value}>{c.label}</option>
                                ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <Label className="text-slate-700 font-medium block mb-2">Priority Level</Label>
                        <div className="flex gap-3">
                            {['normal', 'high', 'urgent'].map(p => (
                                <label 
                                    key={p} 
                                    className={`
                                        flex-1 relative flex items-center justify-center h-12 rounded-lg border cursor-pointer transition-all select-none
                                        ${formData.priority === p 
                                            ? p === 'urgent' ? 'bg-red-50 border-red-200 text-red-700 font-bold shadow-sm' 
                                            : p === 'high' ? 'bg-orange-50 border-orange-200 text-orange-700 font-bold shadow-sm'
                                            : 'bg-blue-50 border-blue-200 text-blue-700 font-bold shadow-sm'
                                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                        }
                                    `}
                                >
                                    <input 
                                        type="radio" 
                                        name="priority"
                                        value={p} 
                                        className="opacity-0 absolute inset-0 cursor-pointer"
                                        checked={formData.priority === p}
                                        onChange={e => setFormData({...formData, priority: e.target.value})}
                                    />
                                    <span className="capitalize flex items-center gap-1.5">
                                        {formData.priority === p && <Check className="w-3.5 h-3.5" />}
                                        {p}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
           </div>

           {/* Section 2: Location */}
           <div className="space-y-5 pt-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                   <div className="bg-green-100 p-1.5 rounded-full text-green-600">
                       <MapPin className="w-4 h-4" />
                   </div>
                   <h3 className="font-semibold text-slate-800">2. Incident Location</h3>
               </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <Label className="text-slate-700 font-medium">Ward No.</Label>
                        <div className="mt-2 relative">
                             <Input 
                                value={userProfile?.ward ? `Ward ${userProfile.ward}` : 'Auto-detecting...'} 
                                disabled 
                                className="bg-slate-100 border-slate-200 text-slate-500 h-12 pl-10" 
                            />
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="area" className="text-slate-700 font-medium">Area / Locality *</Label>
                        <Input 
                           id="area" 
                           value={formData.area} 
                           onChange={e => setFormData({...formData, area: e.target.value})}
                           placeholder="e.g. Sector 12, Main Market"
                           className="mt-2 h-12 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                           required
                        />
                    </div>
                </div>
                
                <div>
                    <Label htmlFor="address" className="text-slate-700 font-medium">Specific Landmark</Label>
                    <Input 
                        id="address" 
                        value={formData.address}
                        onChange={e => setFormData({...formData, address: e.target.value})}
                        placeholder="e.g. Near Bus Stop, Opposite City Hospital"
                        className="mt-2 h-12 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                </div>
           </div>

           {/* Section 3: Details */}
           <div className="space-y-5 pt-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                   <div className="bg-purple-100 p-1.5 rounded-full text-purple-600">
                       <Info className="w-4 h-4" />
                   </div>
                   <h3 className="font-semibold text-slate-800">3. Complaint Details</h3>
               </div>

               <div>
                    <Label htmlFor="description" className="text-slate-700 font-medium">Description *</Label>
                    <Textarea 
                        id="description" 
                        required
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        placeholder="Please describe the issue in detail..."
                        className="mt-2 min-h-[120px] border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 resize-y"
                    />
                    <p className="text-xs text-slate-400 mt-2 text-right">
                        Provide as much detail as possible to help us resolve it faster.
                    </p>
                </div>
           </div>

           {/* Section 4: Evidence */}
           <div className="space-y-5 pt-4">
               <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                   <div className="bg-orange-100 p-1.5 rounded-full text-orange-600">
                       <Camera className="w-4 h-4" />
                   </div>
                   <h3 className="font-semibold text-slate-800">4. Photo Evidence (Optional)</h3>
               </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {files.map((file, index) => (
                        <div key={index} className="relative aspect-square border-2 border-slate-100 rounded-xl overflow-hidden group">
                            <Image 
                                src={URL.createObjectURL(file)} 
                                alt="preview" 
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button type="button" onClick={() => removeFile(index)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                    {files.length < 3 && (
                        <label className="aspect-square border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group">
                            <div className="bg-slate-100 p-3 rounded-full mb-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors text-slate-400">
                                <Upload className="h-6 w-6" />
                            </div>
                            <span className="text-sm font-medium text-slate-500 group-hover:text-blue-600">Upload Photo</span>
                            <span className="text-xs text-slate-400 mt-1">Max 3 (5MB each)</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} multiple />
                        </label>
                    )}
                </div>
           </div>

           <div className="pt-8 border-t border-slate-100 flex items-center justify-end gap-4">
                <Button variant="ghost" type="button" className="text-slate-500 h-12 px-6" onClick={() => router.back()}>
                    Cancel
                </Button>
                <Button type="submit" className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg hover:shadow-blue-600/20 transition-all text-base" disabled={loading || uploading}>
                    {loading || uploading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          {uploading ? 'Uploading Evidence...' : 'Submitting Complaint...'}
                        </>
                    ) : (
                        'Submit Complaint'
                    )}
                </Button>
           </div>
       </form>
    )
}
