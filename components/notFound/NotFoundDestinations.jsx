import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { popularDestinations } from "@/constants/notFoundData"

const CardIllustration = ({ type }) => {
    if (type === "services") {
        return (
            <div className="w-full h-52 sm:h-56 bg-zintra-primary-tint flex items-center justify-center p-zintra-6">
                <div className="w-44 bg-zintra-primary-on rounded-zintra-5 p-3 shadow-xs border border-zintra-border/40 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="w-full h-24 rounded-zintra-4 bg-zintra-primary text-zintra-primary-on p-3.5 flex items-center">
                        <span className="text-caption font-bold tracking-tight">
                            Your next move
                        </span>
                    </div>
                    <div className="h-2 w-24 rounded-full bg-zintra-surface-muted/80 mt-3" />
                </div>
            </div>
        )
    }

    if (type === "work") {
        return (
            <div className="w-full h-52 sm:h-56 bg-zintra-secondary-tint flex items-center justify-center p-zintra-6">
                <div className="relative w-44 h-28 flex items-center justify-center">
                    {/* Left Lime Tilted Card */}
                    <div className="absolute left-3 w-24 h-22 rounded-zintra-4 bg-zintra-success-muted/75 -rotate-12 transition-transform duration-300 group-hover:-rotate-16 group-hover:-translate-x-1" />
                    {/* Right Periwinkle Tilted Card */}
                    <div className="absolute right-3 w-24 h-22 rounded-zintra-4 bg-zintra-primary-muted/55 rotate-12 transition-transform duration-300 group-hover:rotate-16 group-hover:translate-x-1" />
                    {/* Center Front Royal Blue Card */}
                    <div className="relative z-10 w-32 h-24 rounded-zintra-4 bg-zintra-primary text-zintra-primary-on p-3 flex items-end shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                        <span className="text-caption font-bold">NexGen</span>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full h-52 sm:h-56 bg-zintra-primary-tint flex items-center justify-center p-zintra-6">
            <div className="flex items-center -space-x-3 transition-transform duration-300 group-hover:scale-105">
                <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-zintra-secondary ring-2 ring-zintra-primary-tint" />
                <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-zintra-success-muted ring-2 ring-zintra-primary-tint" />
                <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-zintra-primary-muted ring-2 ring-zintra-primary-tint" />
                <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-zintra-ink text-zintra-primary-on ring-2 ring-zintra-primary-tint flex items-center justify-center text-caption font-bold">
                    Hi
                </span>
            </div>
        </div>
    )
}

const NotFoundDestinations = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on border-t border-[#E2E5EC]">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        Find your way
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-4 lg:gap-zintra-12 mb-zintra-8 sm:mb-zintra-12">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        Popular places to start.
                    </h2>
                    <p className="text-body-sm sm:text-body-base text-zintra-ink-muted lg:max-w-xs">
                        Where most visitors go next. Each one is a good place to pick things up again.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-zintra-6 sm:gap-zintra-7">
                    {popularDestinations.map((item) => (
                        <Link
                            key={item.id}
                            href={item.href}
                            className="group flex flex-col bg-zintra-primary-on border border-[#E2E5EC] hover:border-zintra-ink/25 rounded-zintra-6 overflow-hidden transition-all duration-200 hover:shadow-sm"
                        >
                            <CardIllustration type={item.illustration} />

                            <div className="p-zintra-6 mt-8 mb-4 flex-1 flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-3 mb-zintra-3">
                                    <h3 className="text-h4 font-semibold text-zintra-ink group-hover:text-zintra-primary transition-colors mb-4">
                                        {item.title}
                                    </h3>
                                    <span className="inline-flex items-center justify-center px-3 py-3 rounded-full border border-zintra-border text-zintra-ink group-hover:bg-zintra-ink group-hover:text-zintra-primary-on group-hover:border-zintra-ink transition-colors shrink-0">
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </span>
                                </div>

                                <p className="text-body-sm text-zintra-ink-muted">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default NotFoundDestinations