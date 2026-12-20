

import { nextStepsData } from "@/constants/contactData"

const badgeToneStyles = {
    primary: "bg-zintra-primary-tint text-zintra-primary",
    success: "bg-zintra-success-tint text-zintra-success-hover",
    secondary: "bg-zintra-secondary-tint text-zintra-secondary-hover",
}

const ContactNextSteps = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        After you hit send
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-5 lg:gap-zintra-12 mb-zintra-8 sm:mb-zintra-10">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        What happens next.
                    </h2>
                    <p className="text-body-base sm:text-body-base text-zintra-ink-muted lg:max-w-md">
                        No sales funnel, no pressure. Three simple steps from first message to a clear plan.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-zintra-6 sm:gap-zintra-7">
                    {nextStepsData.map((step) => {
                        const badgeClass =
                            badgeToneStyles[step.badgeTone] ?? badgeToneStyles.primary

                        return (
                            <article
                                key={step.id}
                                className="bg-zintra-primary-on rounded-zintra-6 p-zintra-6 sm:px-zintra-9 sm:pt-zintra-9 sm:pb-zintra-12  flex flex-col justify-between border border-zintra-primary-muted/20 hover:border-zintra-ink/20 transition-colors"
                            >
                                <div className="flex items-center justify-between gap-3 mb-zintra-6">
                                    <span className="text-caption font-bold text-zintra-primary">
                                        {step.id}
                                    </span>
                                    <span
                                        className={`px-zintra-3 py-1 rounded-full text-[11px] font-semibold ${badgeClass}`}
                                    >
                                        {step.badge}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-h5 font-semibold text-zintra-ink mb-zintra-6">
                                        {step.title}
                                    </h3>
                                    <p className="text-body-sm sm:text-body-base text-zintra-ink-muted">
                                        {step.description}
                                    </p>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ContactNextSteps