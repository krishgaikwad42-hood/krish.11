import { createClient } from "@/utils/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export default async function UserManagementPage({
    searchParams,
}: {
    searchParams: { q?: string }
}) {
    const { q } = await searchParams
    const supabase = await createClient()

    let query = supabase.from('profiles').select('*').order('created_at', { ascending: false })

    if (q) {
        query = query.ilike('name', `%${q}%`) // or mobile
    }

    const { data: users } = await query

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">User Management</h1>
                <Button>Add New User</Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Registered Users</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 relative max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input 
                           type="text" 
                           placeholder="Search users..." 
                           className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm pl-9 ring-offset-background"
                           defaultValue={q}
                           // Need Client Component for real search interaction or form
                        />
                    </div>

                    <div className="rounded-md border">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 border-b">
                                <tr>
                                    <th className="h-12 px-4 text-left font-medium text-muted-foreground">Name</th>
                                    <th className="h-12 px-4 text-left font-medium text-muted-foreground">Role</th>
                                    <th className="h-12 px-4 text-left font-medium text-muted-foreground">Ward</th>
                                    <th className="h-12 px-4 text-left font-medium text-muted-foreground">Status</th>
                                    <th className="h-12 px-4 text-right font-medium text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users && users.map((user) => (
                                    <tr key={user.id} className="border-b hover:bg-slate-50/50 transition-colors">
                                        <td className="p-4 font-medium">
                                            {user.name}
                                            <div className="text-xs text-muted-foreground font-normal">{user.mobile}</div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant={user.role === 'admin' ? 'default' : user.role === 'authority' ? 'secondary' : 'outline'}>
                                                {user.role}
                                            </Badge>
                                        </td>
                                        <td className="p-4">Ward {user.ward}</td>
                                        <td className="p-4 capitalize">{user.status}</td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="sm">Edit</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
