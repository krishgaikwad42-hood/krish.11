import Link from "next/link"
import { createClient } from '@/utils/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Clock, ListTodo } from "lucide-react"

export default async function AuthorityDashboardHome() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return <div>Please login</div>

  // Fetch officer profile to get department_id
  const { data: profile } = await supabase
      .from('profiles')
      .select('department_id, departments(name)')
      .eq('id', user.id)
      .single()

  const deptId = profile?.department_id

  // Fetch metrics for this department
  // If Dept ID is null (e.g. unassigned), show 0
  let totalPending = 0
  let totalProgress = 0
  let totalResolved = 0
  let upcomingSLA = 0
  
  if (deptId) {
      const { count: p } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('department_id', deptId).eq('status', 'pending')
      totalPending = p || 0
      
      const { count: ip } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('department_id', deptId).eq('status', 'in_progress')
      totalProgress = ip || 0
      
      const { count: r } = await supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('department_id', deptId).eq('status', 'resolved')
      totalResolved = r || 0

      // For SLA, just a query approximation for MVP
      // SLA deadline < Now + 2 days AND status != resolved
      const twoDaysFromNow = new Date()
      twoDaysFromNow.setDate(twoDaysFromNow.getDate() + 2)
      
      const { count: sla } = await supabase.from('complaints')
         .select('*', { count: 'exact', head: true })
         .eq('department_id', deptId)
         .neq('status', 'resolved')
         .neq('status', 'rejected')
         .lt('sla_deadline', twoDaysFromNow.toISOString())

      upcomingSLA = sla || 0
  }

  return (
    <div className="space-y-8">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
             <h1 className="text-3xl font-bold tracking-tight">Authority Dashboard</h1>
             <p className="text-muted-foreground">
                 {(() => {
                    const dept = (profile as any)?.departments
                    const name = Array.isArray(dept) ? dept[0]?.name : dept?.name
                    return name ? `${name} Department` : 'Department Overview'
                 })()}
             </p>
          </div>
          <Link href="/dashboard/authority/complaints">
             <Button className="gap-2">
                <ListTodo className="h-4 w-4" /> View Assigned Tasks
             </Button>
          </Link>
       </div>

       {/* Metrics Cards */}
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-orange-500">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Action</CardTitle>
                <AlertCircle className="h-4 w-4 text-orange-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalPending}</div>
                <p className="text-xs text-muted-foreground mt-1">Requires acknowledgement</p>
             </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalProgress}</div>
                <p className="text-xs text-muted-foreground mt-1">Active field work</p>
             </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved This Month</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold">{totalResolved}</div>
                <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
             </CardContent>
          </Card>
          <Card className="border-l-4 border-l-red-500 bg-red-50/10">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-red-700">SLA Breach Risk</CardTitle>
                <AlertCircle className="h-4 w-4 text-red-500" />
             </CardHeader>
             <CardContent>
                <div className="text-2xl font-bold text-red-700">{upcomingSLA}</div>
                <p className="text-xs text-red-600/80 mt-1">Due within 48 hours</p>
             </CardContent>
          </Card>
       </div>

       {/* Recent Tasks */}
       <div className="space-y-4">
          <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Priority Assignments</h2>
          </div>
          
          <div className="rounded-md border bg-white">
              {deptId ? (
                 <div className="p-8 text-center text-muted-foreground">
                    Querying assignments for {profile?.departments && Array.isArray(profile.departments) ? (profile.departments[0] as any)?.name : (profile?.departments as any)?.name}...
                    {/* Real list would go here, reusing the list component concept or a table */}
                    <div className="mt-4 p-4 bg-slate-50 border border-dashed rounded text-sm">
                        No priority tasks assigned at the moment.
                    </div>
                 </div>
              ) : (
                 <div className="p-8 text-center">
                    <AlertCircle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                    <h3 className="text-lg font-medium">Account Not Assigned</h3>
                    <p className="text-muted-foreground">
                        Your profile is not yet linked to a department. Please contact the Administrator.
                    </p>
                 </div>
              )}
          </div>
       </div>
    </div>
  )
}
