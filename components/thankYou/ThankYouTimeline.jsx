import { Check } from "lucide-react"
import { thankYouTimelineSteps } from "@/constants/thankYouData"

const ThankYouTimeline = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on border-t border-zintra-ink/10">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        What happens next
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-4 lg:gap-zintra-12 mb-zintra-9 sm:mb-zintra-11">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        From enquiry to a clear plan.
                    </h2>
                    <p className="text-body-sm sm:text-body-base text-zintra-ink-muted lg:max-w-xs">
                        No sales funnel, no pressure. Here&apos;s exactly what to expect and when.
                    </p>
                </div>

                {/* 4-Step Progress Track */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-zintra-8 lg:gap-zintra-6">
                    {thankYouTimelineSteps.map((step) => {
                        const isDone = step.status === "done"
                        const isCurrent = step.status === "current"

                        return (
                            <div key={step.id} className="flex flex-col items-start">
                                {/* Node + Horizontal Progress Line */}
                                <div className="flex items-center w-full mb-zintra-5">
                                    <span
                                        className={`w-9 h-9 rounded-full flex items-center justify-center text-caption font-bold shrink-0 ${isDone
                                                ? "bg-zintra-primary text-zintra-primary-on"
                                                : isCurrent
                                                    ? "bg-zintra-secondary text-zintra-secondary-on"
                                                    : "bg-zintra-primary-on border border-zintra-border text-zintra-ink-muted"
                                            }`}
                                    >
                                        {isDone ? (
                                            <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                                        ) : (
                                            step.id
                                        )}
                                    </span>

                                    <div
                                        aria-hidden="true"
                                        className={`h-0.5 flex-1 ml-zintra-3 ${isDone ? "bg-zintra-primary" : "bg-zintra-border"
                                            }`}
                                    />
                                </div>

                                <p
                                    className={`text-[11px] uppercase tracking-wider font-bold mb-zintra-2 ${isDone
                                            ? "text-zintra-primary"
                                            : isCurrent
                                                ? "text-zintra-secondary-hover"
                                                : "text-zintra-ink-muted"
                                        }`}
                                >
                                    {step.eyebrow}
                                </p>

                                <h3 className="text-h5 font-bold text-zintra-ink mb-zintra-2">
                                    {step.title}
                                </h3>

                                <p className="text-body-sm text-zintra-ink-muted">
                                    {step.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ThankYouTimeline