import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Clock, AlertCircle } from "lucide-react"

export default async function ComplaintTrackPage({
    params,
}: {
    params: { id: string }
}) {
    const { id } = await params
    
    const supabase = await createClient()
    
    // Fetch complaint details
    const { data: complaint, error } = await supabase
        .from('complaints')
        .select(`
            *,
            departments(name),
            timeline:complaint_timeline(*)
        `)
        .eq('id', id)
        .single() // Calendar removed
        
    if (!complaint || error) {
        notFound()
    }

    const { data: timeline } = await supabase
        .from('complaint_timeline')
        .select('*')
        .eq('complaint_id', id)
        .order('timestamp', { ascending: false })

    return (
        <div className="container py-8 max-w-5xl">
            <Link href="/complaints/track" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to My Complaints
            </Link>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Left Column: Timeline */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Complaint Journey</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative border-l border-slate-200 ml-3 space-y-8 pb-4">
                                {/* Current Status Marker */}
                                <div className="mb-8 ml-6">
                                    <div className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border border-white bg-primary ring-4 ring-slate-50" />
                                    <h3 className="flex items-center text-lg font-semibold text-gray-900">
                                        Current Status: <span className="capitalize ml-2 text-primary">{complaint.status.replace('_', ' ')}</span>
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Last updated: {new Date(complaint.updated_at).toLocaleDateString()}
                                    </p>
                                </div>

                                {/* Timeline Events */}
                                {timeline && timeline.map((event) => (
                                    <div key={event.id} className="ml-6 relative">
                                        <div className="absolute -left-[30px] mt-1.5 h-3 w-3 rounded-full border border-white bg-slate-200" />
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 capitalize">
                                                    Status changed to {event.status.replace('_', ' ')}
                                                </p>
                                                {event.remarks && (
                                                    <p className="mt-1 text-sm text-gray-600 bg-slate-50 p-3 rounded-md border">
                                                        "{event.remarks}"
                                                    </p>
                                                )}
                                            </div>
                                            <time className="text-xs text-muted-foreground whitespace-nowrap mt-1 sm:mt-0 sm:ml-4">
                                                {new Date(event.timestamp).toLocaleString()}
                                            </time>
                                        </div>
                                    </div>
                                ))}

                                {/* Submission Event (Final item) */}
                                <div className="ml-6 relative">
                                     <div className="absolute -left-[30px] mt-1.5 h-3 w-3 rounded-full border border-white bg-green-500" />
                                     <div>
                                         <p className="text-sm font-medium text-gray-900">Complaint Submitted</p>
                                         <p className="text-sm text-muted-foreground mt-1">
                                             Complaint registered by {complaint.citizen_id ? 'You' : 'Citizen'}
                                         </p>
                                     </div>
                                     <time className="text-xs text-muted-foreground mt-1 block">
                                         {new Date(complaint.created_at).toLocaleString()}
                                     </time>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-4 items-start">
                        <Clock className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-blue-900">Estimated Resolution</h4>
                            <p className="text-sm text-blue-800 mt-1">
                                Standard resolution time for this category is 7 days. 
                                {complaint.expected_resolution_date ? (
                                    ` Expected completion by ${new Date(complaint.expected_resolution_date).toLocaleDateString()}.`
                                ) : (
                                    ' A verified date will be provided once acknowledged.'
                                )}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Details */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Complaint ID</p>
                                <p className="font-mono font-medium">{complaint.readable_id || 'Generating...'}</p>
                            </div>
                            
                            {complaint.status === 'pending_acknowledgement' && (
                                <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 flex gap-4 items-start">
                                    <AlertCircle className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-orange-900">Pending Acknowledgement</p>
                                        <p className="text-sm text-orange-700 mt-1">This complaint has not yet been reviewed by the department.</p>
                                    </div>
                                </div>
                            )}

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase flex items-center gap-1">
                                    <MapPin className="h-3 w-3" /> Location
                                </p>
                                <p className="font-medium">Ward {complaint.ward}, {complaint.area}</p>
                                <p className="text-sm text-muted-foreground">{complaint.location_address}</p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase flex items-center gap-1">
                                    <AlertCircle className="h-3 w-3" /> Category
                                </p>
                                <p className="font-medium">{complaint.category}</p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Assigned Department</p>
                                <p className="font-medium">{complaint.departments?.name || 'Pending Assignment'}</p>
                            </div>
                            
                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Priority</p>
                                <Badge variant={complaint.priority === 'urgent' ? 'destructive' : 'secondary'} className="capitalize mt-1">
                                    {complaint.priority}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                         <CardHeader>
                             <CardTitle>Description</CardTitle>
                         </CardHeader>
                         <CardContent>
                             <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                 {complaint.description}
                             </p>
                         </CardContent>
                    </Card>

                    {complaint.photos && complaint.photos.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Photos</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-2">
                                     {complaint.photos.map((url: string, idx: number) => (
                                         <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="block relative aspect-square bg-slate-100 rounded overflow-hidden hover:opacity-90 transition-opacity">
                                             <img src={url} alt={`Evidence ${idx + 1}`} className="object-cover w-full h-full" />
                                         </a>
                                     ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}
