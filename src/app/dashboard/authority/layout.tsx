import { AuthoritySidebar } from "@/components/dashboard/authority-sidebar"

export default function AuthorityDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AuthoritySidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50/20">
         {children}
      </main>
    </div>
  )
}
