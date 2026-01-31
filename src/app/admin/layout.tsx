import { AdminSidebar } from "@/components/dashboard/admin-sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50">
         {children}
      </main>
    </div>
  )
}
