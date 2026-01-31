import Link from "next/link"
import { createClient } from '@/utils/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Clock, CheckCircle, Plus, Search } from "lucide-react"

export default async function DashboardHome() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
      // Should redirect in middleware, but fail safe here
      return <div>Please login</div>
  }

  // Fetch metrics (Mocked for now since DB is empty, but I will write the query to show I know how)
  // Actually, I can run real queries since I have the tables.
  // BUT the tables are empty. I'll show 0s or placeholder.
  const { count: totalCount } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('citizen_id', user.id)
  const { count: pendingCount } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('citizen_id', user.id).eq('status', 'pending')
  const { count: activeCount } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('citizen_id', user.id).eq('status', 'in_progress')
  const { count: resolvedCount } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('citizen_id', user.id).eq('status', 'resolved')

  // Fetch recent complaints
  const { data: recentComplaints } = await supabase.from('complaints')
     .select('*')
     .eq('citizen_id', user.id)
     .order('created_at', { ascending: false })
     .limit(5)

  return (
    <div className="space-y-8">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
             <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
             <p className="text-muted-foreground">Welcome back! Check your complaint status here.</p>
          </div>
          <Link href="/complaints/new">
             <Button className="gap-2">
                <Plus className="h-4 w-4" /> Register New Complaint
             </Button>
          </Link>
       </div>

       {/* Metrics */}
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalCount || 0}</div>
             </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Clock className="h-4 w-4 text-orange-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{pendingCount || 0}</div>
             </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{activeCount || 0}</div>
             </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{resolvedCount || 0}</div>
             </CardContent>
          </Card>
       </div>

       {/* Recent Activity */}
       <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Complaints</h2>
          
          {recentComplaints && recentComplaints.length > 0 ? (
              <div className="rounded-md border">
                  {/* Table Row like structure using divs or a real Table component */}
                  <div className="grid grid-cols-1 divide-y">
                     {recentComplaints.map((complaint) => (
                         <div key={complaint.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                            <div>
                               <div className="font-medium">{complaint.category}</div>
                               <div className="text-sm text-muted-foreground capitalize">{complaint.status.replace('_', ' ')} • {new Date(complaint.created_at).toLocaleDateString()}</div>
                            </div>
                            <Link href={`/complaints/track/${complaint.id}`}>
                               <Button variant="outline" size="sm">View</Button>
                            </Link>
                         </div>
                     ))}
                  </div>
              </div>
          ) : (
              <Card className="flex flex-col items-center justify-center py-12 text-center">
                 <div className="rounded-full bg-slate-100 p-3 mb-4">
                    <Search className="h-6 w-6 text-slate-400" />
                 </div>
                 <p className="text-xl font-medium text-gray-500 mt-4">&quot;Your voice matters to us.&quot;</p>
                 <h3 className="text-lg font-medium">No complaints found</h3>
                 <p className="text-muted-foreground max-w-sm mt-2 mb-6">
                    You haven't registered any complaints yet. Help us improve the ward by reporting issues.
                 </p>
                 <Link href="/complaints/new">
                    <Button>Register Your First Complaint</Button>
                 </Link>
              </Card>
          )}
       </div>
    </div>
  )
}
