import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Calendar, ArrowRight } from "lucide-react"

export default async function AuthorityComplaintsPage({
    searchParams,
}: {
    searchParams: { status?: string; q?: string }
}) {
    const { status, q } = await searchParams
    
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return <div>Please login</div>

    // Get Department
    const { data: profile } = await supabase
        .from('profiles')
        .select('department_id')
        .eq('id', user.id)
        .single()

    if (!profile?.department_id) {
        return <div className="p-8">Details: Profile not linked to department.</div>
    }

    let query = supabase
        .from('complaints')
        .select('*')
        .eq('department_id', profile.department_id)
        .order('priority', { ascending: false }) // Urgent first
        .order('created_at', { ascending: true }) // Oldest first (FIFO)

    if (status && status !== 'all') {
        query = query.eq('status', status)
    }
    
    if (q) {
        query = query.ilike('description', `%${q}%`)
    }

    const { data: complaints, error } = await query

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Assigned Complaints</h1>
                    <p className="text-muted-foreground">Manage and resolve reported issues</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg border flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search description or ID..." 
                        className="pl-9"
                        name="q"
                        defaultValue={q}
                    />
                </div>
                <div className="flex gap-2 bg-slate-100 p-1 rounded-md">
                    <Link href="/dashboard/authority/complaints?status=all">
                        <Button variant={!status || status === 'all' ? 'outline' : 'ghost'} size="sm" className={!status || status === 'all' ? 'bg-white shadow-sm' : ''}>All</Button>
                    </Link>
                    <Link href="/dashboard/authority/complaints?status=pending">
                        <Button variant={status === 'pending' ? 'outline' : 'ghost'} size="sm" className={status === 'pending' ? 'bg-white shadow-sm text-orange-600' : ''}>Pending</Button>
                    </Link>
                    <Link href="/dashboard/authority/complaints?status=in_progress">
                        <Button variant={status === 'in_progress' ? 'outline' : 'ghost'} size="sm" className={status === 'in_progress' ? 'bg-white shadow-sm text-blue-600' : ''}>In Progress</Button>
                    </Link>
                    <Link href="/dashboard/authority/complaints?status=resolved">
                        <Button variant={status === 'resolved' ? 'outline' : 'ghost'} size="sm" className={status === 'resolved' ? 'bg-white shadow-sm text-green-600' : ''}>Resolved</Button>
                    </Link>
                </div>
            </div>

            {/* Table/List View */}
            <div className="grid gap-4">
                {complaints && complaints.length > 0 ? (
                    complaints.map((complaint) => (
                        <Card key={complaint.id} className="hover:border-primary/50 transition-colors">
                            <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row">
                                    {/* Priority Strip */}
                                    <div className={`w-full md:w-2 h-2 md:h-auto ${
                                        complaint.priority === 'urgent' ? 'bg-red-500' : 
                                        complaint.priority === 'high' ? 'bg-orange-500' : 'bg-green-500'
                                    }`} />
                                    
                                    <div className="flex-1 p-6">
                                        <div className="flex flex-col md:flex-row justify-between gap-4 mb-2">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline" className="font-mono">{complaint.readable_id || 'ID-XXX'}</Badge>
                                                <Badge variant={complaint.priority === 'urgent' ? 'destructive' : 'secondary'} className="uppercase text-[10px]">
                                                    {complaint.priority} Priority
                                                </Badge>
                                            </div>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Calendar className="h-3 w-3" /> {new Date(complaint.created_at).toLocaleString()}
                                            </span>
                                        </div>
                                        
                                        <h3 className="font-semibold text-lg mb-1">{complaint.category}</h3>
                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{complaint.description}</p>
                                        
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4 text-gray-400" /> Ward {complaint.ward}, {complaint.area}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="p-6 border-t md:border-t-0 md:border-l bg-slate-50 flex flex-col justify-center items-center gap-3 min-w-[150px]">
                                        <div className={`text-sm font-medium capitalize px-3 py-1 rounded-full ${
                                            complaint.status === 'resolved' ? 'bg-green-100 text-green-700' :
                                            complaint.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                            'bg-orange-100 text-orange-700'
                                        }`}>
                                            {complaint.status.replace('_', ' ')}
                                        </div>
                                        <Link href={`/dashboard/authority/complaints/${complaint.id}`}>
                                            <Button size="sm" className="w-full">
                                                Manage <ArrowRight className="ml-2 h-3 w-3" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                   <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                        <p className="text-muted-foreground">No complaints found assigned to your department.</p>
                   </div>
                )}
            </div>
        </div>
    )
}
