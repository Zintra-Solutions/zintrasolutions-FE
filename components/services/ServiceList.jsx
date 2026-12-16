import Button from "../ui/Button"
import ServiceCard from "./ServiceCard"
import ServiceProjectCard from "./ServiceProjectCard"
import { expertiseData } from "@/constants/expertiseData"
import { projectsData } from "@/constants/projectData"

const ServiceList = () => {
    const projects = projectsData.slice(0, 2)

    return (
        <div>
            {/* Expertise Grid */}
            <section id="expertise" className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface">
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                    <div className="mb-zintra-5">
                        <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                            <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                            What can we do
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-5 lg:gap-zintra-12 mb-zintra-8 sm:mb-zintra-9">
                        <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink lg:max-w-md">
                            Built around what your business needs.
                        </h2>
                        <p className="text-body-base sm:text-body-lg text-zintra-ink-tint lg:max-w-md">
                            Choose the expertise you need, or bring it all together for one considered digital experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-zintra-6 sm:gap-zintra-7">
                        {expertiseData.map((expertise) => (
                            <ServiceCard key={expertise.id} expertise={expertise} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on">
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                    <div className="mb-zintra-5">
                        <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                            <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                            From expertise to experience
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-5 sm:gap-zintra-6 mb-zintra-8 sm:mb-zintra-9">
                        <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                            A little of what we can do.
                        </h2>
                        <div className="shrink-0">
                            <Button
                                href="/work"
                                iconRight="/images/nav-arrow.svg"
                                type="ctaSecondary"
                                size="iconOnly"
                                className="bg-zintra-card text-zintra-ink"
                            >
                                Explore our work
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-zintra-7 sm:gap-zintra-9">
                        {projects.map((project) => (
                            <ServiceProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ServiceList