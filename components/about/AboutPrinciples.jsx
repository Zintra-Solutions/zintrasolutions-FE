import { principlesData } from "@/constants/aboutData"

const AboutPrinciples = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-ink text-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow">
                        <span className="inline-block bg-zintra-secondary w-2 h-2 rounded-full shrink-0" />
                        Why we exist
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-5 lg:gap-zintra-10 mb-zintra-7 sm:mb-zintra-9">
                    <h2 className="font-bold text-h3 sm:text-h2 lg:text-h1 tracking-tight flex-1">
                        Principles we work by.
                    </h2>
                    <p className="text-body-sm sm:text-body-lg flex-1 text-zintra-primary-on/50">
                        The way we work matters as much as what we make. These four ideas shape every engagement.
                    </p>
                </div>

                

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-zintra-8 sm:pt-zintra-10">
                    {principlesData.map((principle) => (
                        <div
                            key={principle.id}
                            className="flex flex-col items-start gap-2.5  sm:py-0 border-t border-zintra-ink-muted/50 "
                        >
                            <span className="text-caption text-zintra-secondary font-semibold  pt-6">
                                {principle.id}
                            </span>
                            <h3 className="text-h5 font-bold text-zintra-primary-on">
                                {principle.title}
                            </h3>
                            <p className="text-body-sm sm:text-body-base text-zintra-primary-on/50 pb-6">
                                {principle.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AboutPrinciples