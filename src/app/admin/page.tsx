import { createClient } from '@/utils/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building2, FileText, Activity } from "lucide-react"

export default async function AdminDashboardHome() {
  const supabase = await createClient()
  
  // Fetch System Metrics using count
  // In a real app we might use a materialized view or RPC for performance
  const { count: totalUsers } = await supabase.from('profiles').select('*', { count: 'exact', head: true })
  const { count: totalComplaints } = await supabase.from('complaints').select('*', { count: 'exact', head: true })
  
  // Get active departments (non-zero ID just in case)
  const { count: activeDepartments } = await supabase.from('departments').select('*', { count: 'exact', head: true }).eq('status', 'active')
  
  const { count: pendingComplaints } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('status', 'pending')

  return (
    <div className="space-y-8">
       <div>
           <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
           <p className="text-muted-foreground">Monitor system health and perform administrative tasks.</p>
       </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalUsers || 0}</div>
             </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalComplaints || 0}</div>
             </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Departments</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{activeDepartments || 0}</div>
             </CardContent>
          </Card>
           <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Health</CardTitle>
                <Activity className="h-4 w-4 text-green-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold text-green-600">Operational</div>
                <p className="text-xs text-muted-foreground mt-1">
                   {pendingComplaints} pending items
                </p>
             </CardContent>
          </Card>
       </div>
    </div>
  )
}
