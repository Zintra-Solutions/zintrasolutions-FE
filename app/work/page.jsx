

import WorkHero from "@/components/work/WorkHero"
import WorkShowcase from "@/components/work/WorkShowcase"
import ServiceFaq from "@/components/services/ServiceFaq"
import FinalCTA from "@/components/FinalCTA"

export const metadata = {
  title: "Work | Zintra Solutions",
  description: "Built with purpose. Made to make a mark. Explore selected digital products, web platforms, and brand systems by Zintra.",
}

const WorkPage = () => {
  return (
    <div className="min-h-screen">
      <WorkHero />
      <WorkShowcase />
      <ServiceFaq />
      <FinalCTA />          
    </div>
  )
}

export default WorkPage