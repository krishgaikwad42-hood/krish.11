import { createClient } from "@/utils/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default async function DepartmentsPage() {
    const supabase = await createClient()
    const { data: departments } = await supabase.from('departments').select('*').order('name')

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Departments</h1>
                <Button>Add Department</Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {departments && departments.map((dept) => (
                    <Card key={dept.id}>
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                                <CardTitle>{dept.name}</CardTitle>
                                <Badge variant={dept.status === 'active' ? 'success' : 'secondary'}>{dept.status}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p>SLA (Urgent): {dept.sla_urgent} days</p>
                                <p>SLA (High): {dept.sla_high} days</p>
                                <p>SLA ({dept.sla_standard} days standard)</p>
                            </div>
                            <div className="mt-4 flex justify-end gap-2">
                                <Button variant="outline" size="sm">Configure</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
