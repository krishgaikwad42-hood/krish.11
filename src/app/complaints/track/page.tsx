import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Calendar, ArrowRight, X } from "lucide-react"

export default async function TrackComplaintsPage({
    searchParams,
}: {
    searchParams: { status?: string; q?: string }
}) {
    // Await searchParams before using them
    const { status, q } = await searchParams
    
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return (
             <div className="container py-12 text-center">
                 <h1 className="text-2xl font-bold mb-4">Please Login</h1>
                 <p className="mb-6">You need to be logged in to track your complaints.</p>
                 <Link href="/login"><Button>Login</Button></Link>
             </div>
        )
    }

    let query = supabase
        .from('complaints')
        .select('*')
        .eq('citizen_id', user.id)
        .order('created_at', { ascending: false })

    if (status && status !== 'all') {
        query = query.eq('status', status)
    }
    
    // Naive search implementation (client-side filtering might be better for small datasets, but let's try db)
    // Note: Supabase text search needs indexes or simple ilike
    if (q) {
        query = query.ilike('description', `%${q}%`)
    }

    const { data: complaints } = await query

    return (
        <div className="container py-8 max-w-5xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Complaints</h1>
                    <p className="text-muted-foreground">Track the status of your reported issues</p>
                </div>
                <Link href="/complaints/new">
                    <Button>Register New Complaint</Button>
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-slate-50 p-4 rounded-lg border mb-6 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search by description..." 
                        className="pl-9 bg-white"
                        // Since this is a server component, we'd need a client component for real-time search or form submission.
                        // For MVP, just UI placeholder or simple form.
                        name="q"
                        defaultValue={q}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    <Link href="/complaints/track?status=all">
                        <Button variant={!status || status === 'all' ? 'default' : 'outline'} size="sm">All</Button>
                    </Link>
                    <Link href="/complaints/track?status=pending">
                        <Button variant={status === 'pending' ? 'default' : 'outline'} size="sm">Pending</Button>
                    </Link>
                    <Link href="/complaints/track?status=in_progress">
                        <Button variant={status === 'in_progress' ? 'default' : 'outline'} size="sm">In Progress</Button>
                    </Link>
                    <Link href="/complaints/track?status=resolved">
                        <Button variant={status === 'resolved' ? 'default' : 'outline'} size="sm">Resolved</Button>
                    </Link>
                </div>
            </div>

            {/* List */}
            <div className="space-y-4">
                {complaints && complaints.length > 0 ? (
                    complaints.map((complaint) => (
                        <Card key={complaint.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row gap-4 justify-between">
                                    <div className="space-y-2 flex-1">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
                                                {complaint.readable_id || 'ID-PENDING'}
                                            </Badge>
                                            <Badge 
                                                variant={
                                                    complaint.status === 'resolved' ? 'success' : 
                                                    complaint.status === 'in_progress' ? 'info' : 
                                                    complaint.status === 'rejected' ? 'destructive' : 'warning'
                                                }
                                                className="capitalize"
                                            >
                                                {complaint.status.replace('_', ' ')}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(complaint.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-lg">{complaint.category} - {complaint.area}</h3>
                                        <p className="text-muted-foreground text-sm line-clamp-2">
                                            {complaint.description}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="hidden md:block text-right text-sm">
                                            <p className="text-muted-foreground">Priority</p>
                                            <span className={`font-medium capitalize ${complaint.priority === 'urgent' ? 'text-red-600' : ''}`}>
                                                {complaint.priority}
                                            </span>
                                        </div>
                                        <Link href={`/complaints/track/${complaint.id}`}>
                                            <Button variant="outline">View Details</Button>
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed">
                        <p className="text-muted-foreground">No complaints found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
