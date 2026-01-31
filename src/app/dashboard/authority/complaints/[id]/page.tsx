import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, User, Calendar } from "lucide-react"
import { UpdateComplaintForm } from "@/components/dashboard/authority/update-complaint-form"

// Force dynamic to prevent caching issues with status updates
export const dynamic = 'force-dynamic'

export default async function AuthorityComplaintDetailPage({
    params,
}: {
    params: { id: string }
}) {
    const { id } = await params
    const supabase = await createClient()

    const { data: complaint, error } = await supabase
        .from('complaints')
        .select(`
            *,
            profiles:citizen_id(name, mobile)
        `)
        .eq('id', id)
        .single()

    if (!complaint || error) notFound()

    return (
        <div className="space-y-6">
            <Link href="/dashboard/authority/complaints" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-2">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to List
            </Link>

            <div className="flex flex-col md:flex-row justify-between gap-4">
                 <div>
                     <h1 className="text-2xl font-bold flex items-center gap-3">
                         Complaint #{complaint.readable_id || '...'}
                         <Badge variant={complaint.status === 'urgent' ? 'destructive' : 'outline'} className="text-sm">
                             {complaint.priority}
                         </Badge>
                     </h1>
                     <p className="text-muted-foreground text-sm mt-1">
                         Registered on {new Date(complaint.created_at).toLocaleString()}
                     </p>
                 </div>
                 <div className="flex gap-2">
                     <Button variant="outline">Print Report</Button>
                 </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Issue Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div>
                                 <h3 className="font-semibold text-gray-900 mb-1">{complaint.category}</h3>
                                 <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{complaint.description}</p>
                             </div>
                             
                             {complaint.photos && complaint.photos.length > 0 && (
                                <div className="grid grid-cols-3 gap-2 mt-4">
                                     {complaint.photos.map((url: string, i: number) => (
                                         <a key={i} href={url} target="_blank" className="aspect-square bg-slate-100 rounded overflow-hidden border">
                                             <img src={url} alt="Proof" className="w-full h-full object-cover" />
                                         </a>
                                     ))}
                                </div>
                             )}
                        </CardContent>
                    </Card>

                    {/* Action Panel */}
                    <Card className="border-primary/20 bg-blue-50/10">
                        <CardHeader>
                            <CardTitle>Update Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <UpdateComplaintForm 
                                complaintId={complaint.id} 
                                currentStatus={complaint.status} 
                             />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Location & Citizen</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div>
                                <p className="text-muted-foreground mb-1 flex items-center gap-1"><MapPin className="h-3 w-3" /> Location</p>
                                <p className="font-medium">Ward {complaint.ward}, {complaint.area}</p>
                                <p>{complaint.location_address}</p>
                            </div>
                            <div className="border-t pt-3">
                                <p className="text-muted-foreground mb-1 flex items-center gap-1"><User className="h-3 w-3" /> Reported By</p>
                                <p className="font-medium">{complaint.profiles?.name || 'Anonymous'}</p>
                                <p>{complaint.profiles?.mobile}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
