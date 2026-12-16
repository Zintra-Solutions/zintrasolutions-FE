import { processData } from "@/constants/processData"

const ServiceClarity = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-ink text-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow">
                        <span className="inline-block bg-zintra-secondary w-2 h-2 rounded-full shrink-0" />
                        How we work
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-5 lg:gap-zintra-10 mb-zintra-7 sm:mb-zintra-9">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight flex-1">
                        Clarity at every step.
                    </h2>
                    <p className="text-body-sm sm:text-body-lg flex-1 text-zintra-primary-on/70">
                        A shared direction, visible progress and a considered handover. You always know what we&apos;re making, and why.
                    </p>
                </div>

                <div className="w-full h-px bg-zintra-ink-muted/30" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y divide-zintra-ink-muted/20 sm:divide-y-0 sm:gap-zintra-8 sm:pt-zintra-10">
                    {processData.map((process) => (
                        <div
                            key={process.id}
                            className="flex flex-col items-start gap-2.5 py-zintra-6 sm:py-0 first:pt-zintra-6 last:pb-0"
                        >
                            <span className="text-caption text-zintra-secondary font-semibold">
                                {process.id}
                            </span>
                            <div className="flex flex-col flex-1 h-full">
                                <h3 className="text-h5 font-bold mb-zintra-3">{process.title}</h3>
                                <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                                    <p className="text-body-sm sm:text-body-base text-zintra-primary-on/70">
                                        {process.description}
                                    </p>
                                    <p className="text-body-sm sm:text-body-base text-zintra-primary-on/90 font-medium mt-auto pt-zintra-1">
                                        {process.outcome}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServiceClarity