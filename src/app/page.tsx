import { Hero } from "@/components/landing/hero"
import { ServicesGrid } from "@/components/landing/services-grid"
import { RepresentativeSection } from "@/components/landing/representative-section"
import { DevelopmentSection } from "@/components/landing/development-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <Hero />
      <ServicesGrid />
      <RepresentativeSection />
      <DevelopmentSection />
    </div>
  )
}
