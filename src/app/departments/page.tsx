import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Building2, Phone, Mail, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const departments = [
    {
        name: "General Administration",
        head: "Shri. Amit Patil",
        contact: "022-23456789",
        email: "admin@vvcmc.in",
        status: "Open",
        desc: "Responsible for overall municipal administration, policy implementation, and inter-departmental coordination."
    },
    {
        name: "Public Health Department",
        head: "Dr. Anjali Deshmukh",
        contact: "022-23456790",
        email: "health@vvcmc.in",
        status: "Open",
        desc: "Manages city hospitals, sanitation, pest control, and public health awareness campaigns."
    },
    {
        name: "Engineering (Civil)",
        head: "Mr. Rohan Mehta",
        contact: "022-23456791",
        email: "engineering@vvcmc.in",
        status: "On Field",
        desc: "Oversees road construction, maintenance of public buildings, and infrastructure development."
    },
    {
        name: "Water Supply Department",
        head: "Mr. Suresh Kadam",
        contact: "022-23456792",
        email: "water@vvcmc.in",
        status: "Open",
        desc: "Ensures regular water supply, pipeline maintenance, and water quality testing."
    },
    {
        name: "Town Planning",
        head: "Mrs. Priya Shah",
        contact: "022-23456793",
        email: "planning@vvcmc.in",
        status: "Open",
        desc: "Handles building permissions, city layout planning, and zoning regulations."
    },
    {
        name: "Solid Waste Management",
        head: "Mr. Vijay Singh",
        contact: "022-23456794",
        email: "waste@vvcmc.in",
        status: "Open",
        desc: "Manages garbage collection, waste processing plants, and city cleanliness drives."
    }
]

export default function DepartmentsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <Link href="/" className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Departments</h1>
                <p className="text-xl text-blue-100 max-w-2xl">
                    Information about various municipal departments and their key responsibilities.
                </p>
            </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xl font-bold text-slate-800">
                                {dept.name}
                            </CardTitle>
                            <Building2 className="h-5 w-5 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                                <Badge variant={dept.status === 'Open' ? 'default' : 'secondary'} className={dept.status === 'Open' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'}>
                                    <Clock className="w-3 h-3 mr-1" /> {dept.status}
                                </Badge>
                            </div>
                            <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                                {dept.desc}
                            </p>
                            <div className="space-y-3 text-sm text-slate-500 border-t border-slate-100 pt-4">
                                <div className="flex items-center gap-2">
                                    <UserIcon className="w-4 h-4 text-slate-400" />
                                    <span className="font-semibold text-slate-700">Head:</span> {dept.head}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-slate-400" />
                                    <span>{dept.contact}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                    <span className="text-blue-600 underline cursor-pointer">{dept.email}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </div>
  )
}

function UserIcon(props: any) {
    return (
        <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        >
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        </svg>
    )
}
