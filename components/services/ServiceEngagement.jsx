import { engagementData } from "@/constants/processData"

const ServiceEngagement = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        Ways to work together
                    </p>
                </div>

                <div className="mb-zintra-8 sm:mb-zintra-9">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        The right shape for your project.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-zintra-6 sm:gap-zintra-8">
                    {engagementData.map(({ id, title, description, details }) => (
                        <article
                            key={id}
                            className="flex flex-col justify-between items-start p-zintra-6 sm:p-zintra-8 bg-zintra-primary-on rounded-zintra-6 border border-zintra-border/60"
                        >
                            <div className="w-full">
                                <div className="flex justify-between items-center gap-4 w-full mb-zintra-4">
                                    <h3 className="font-bold text-h4 sm:text-h3 text-zintra-ink">{title}</h3>
                                    <span className="text-zintra-primary text-caption font-semibold shrink-0">{id}</span>
                                </div>
                                <p className="text-body-sm sm:text-body-base text-zintra-ink-muted">
                                    {description}
                                </p>
                            </div>

                            <div className="w-full">
                                <div className="w-full h-px bg-zintra-ink-muted/10 my-zintra-6" />
                                <p className="text-body-sm text-zintra-ink-tint">{details}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServiceEngagement