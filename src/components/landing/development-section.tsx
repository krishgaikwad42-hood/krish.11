import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin, BarChart3, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Sector 10 Main Road Resurfacing",
    desc: "Complete relaying of 2.5km arterial road with new drainage system and footpath.",
    category: "Infrastructure",
    status: "Completed",
    date: "Jan 15, 2026",
    image: "bg-slate-200", // Placeholder class
    progress: 100
  },
  {
    title: "New Community Hall Construction",
    desc: "State-of-the-art community center with library, senior citizen hall and indoor games.",
    category: "Public Facility",
    status: "In Progress",
    date: "Mar 2026 (Expected)",
    image: "bg-slate-200", 
    progress: 65
  },
  {
    title: "Smart Street Light Installation",
    desc: "Replacing old sodium lamps with energy-efficient LED smart lights across 5 sectors.",
    category: "Smart City",
    status: "Planning",
    date: "Apr 2026 (Start)",
    image: "bg-slate-200",
    progress: 10
  }
]

export function DevelopmentSection() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
               Development <span className="text-blue-600">Initiatives</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl">
               Transparency in action. Track the progress of key infrastructure and public welfare projects in your ward.
            </p>
          </div>
          <Link href="/blogs">
             <Button variant="outline" className="hidden md:flex gap-2 group">
                View All Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </Button>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {projects.map((project, idx) => (
             <Link href={`/blogs/project-${idx}`} key={idx} className="group h-full">
                <Card className="h-full border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
                   
                   {/* Image Area */}
                   <div className={`aspect-video w-full ${project.image} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-white/90 text-slate-900 border-none hover:bg-white backdrop-blur">
                            {project.category}
                         </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                         <span className="text-xs font-semibold flex items-center gap-1 bg-black/30 px-2 py-1 rounded backdrop-blur">
                            <Clock className="w-3 h-3" /> {project.date}
                         </span>
                      </div>
                   </div>

                   <CardContent className="flex-1 p-6 flex flex-col gap-4">
                      <div className="space-y-2">
                         <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                               {project.title}
                            </h3>
                         </div>
                         <p className="text-slate-500 text-sm line-clamp-3">
                            {project.desc}
                         </p>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-auto space-y-2 pt-4">
                         <div className="flex justify-between text-xs font-medium text-slate-600">
                            <span>Status: <span className={project.status === 'Completed' ? 'text-green-600' : 'text-blue-600'}>{project.status}</span></span>
                            <span>{project.progress}%</span>
                         </div>
                         <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                               className={`h-full rounded-full ${project.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} 
                               style={{ width: `${project.progress}%` }} 
                            />
                         </div>
                      </div>
                   </CardContent>
                </Card>
             </Link>
           ))}
        </div>

        <div className="mt-12 text-center md:hidden">
            <Link href="/blogs">
                <Button variant="outline" className="w-full">View All Projects</Button>
            </Link>
        </div>

      </div>
    </section>
  )
}
