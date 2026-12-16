

import { ArrowUpRight, Compass, Eye } from "lucide-react"
import { purposeData } from "@/constants/aboutData"

const AboutPurpose = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        What drives us
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-5 lg:gap-zintra-12 mb-zintra-8 sm:mb-zintra-10">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink lg:max-w-md">
                        A clear purpose behind every project.
                    </h2>
                    <p className="text-body-base sm:text-body-lg text-zintra-ink-muted lg:max-w-md">
                        The beliefs that guide what we take on, how we build it, and what we measure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-zintra-6 sm:gap-zintra-8">
                    {purposeData.map((item) => {
                        const isPrimary = item.accent === "primary"

                        return (
                            <article
                                key={item.id}
                                className="group bg-zintra-primary-on border border-zintra-border hover:border-zintra-ink/20 rounded-zintra-6 p-zintra-6 sm:p-zintra-8 transition-colors"
                            >
                                <div className="flex items-center justify-between mb-zintra-6">
                                    <span
                                        className={`inline-flex items-center justify-center w-10 h-10 rounded-zintra-4 ${isPrimary
                                                ? "bg-zintra-primary-tint text-zintra-primary"
                                                : "bg-zintra-secondary-tint text-zintra-secondary-hover"
                                            }`}
                                    >
                                        {isPrimary ? (
                                            <Compass className="w-5 h-5" aria-hidden="true" />
                                        ) : (
                                            <Eye className="w-5 h-5" aria-hidden="true" />
                                        )}
                                    </span>

                                    <ArrowUpRight
                                        className="w-4 h-4 text-zintra-ink-muted group-hover:text-zintra-ink transition-colors"
                                        aria-hidden="true"
                                    />
                                </div>

                                <h3 className="text-h4 font-bold text-zintra-ink mb-zintra-3">
                                    {item.title}
                                </h3>
                                <p className="text-body-sm sm:text-body-base text-zintra-ink-muted">
                                    {item.description}
                                </p>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default AboutPurpose