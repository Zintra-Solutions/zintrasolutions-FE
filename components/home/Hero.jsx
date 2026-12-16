import { TrendingUp, Star } from "lucide-react"
import { clientLogos } from "@/constants/homeData"
import Button from "../ui/Button"

const Hero = () => {
    return (
        <section className="overflow-hidden bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 pt-zintra-9 sm:pt-zintra-11 lg:pt-zintra-12 pb-zintra-8 sm:pb-zintra-10">
                {/* Centered Hero Copy */}
                <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
                    <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink">
                        We design and build digital products that{" "}
                        <span className="text-zintra-primary">move the numbers</span>
                    </h1>

                    <p className="text-body-sm sm:text-body-base lg:text-body-lg text-zintra-ink-tint max-w-xl mt-zintra-4 sm:mt-zintra-5">
                        Strategy, design and technology delivered as a focused team — built around your goals and shaped for real-world results.
                    </p>

                    <div className="mt-zintra-6 sm:mt-zintra-8">
                        <Button
                            href="/contact"
                            iconRight="/images/nav-arrow.svg"
                            type="ctaPrimary"
                            size="iconOnly"
                        >
                            Book a call
                        </Button>
                    </div>
                </div>

                {/* Dashboard Showcase Graphic with Mobile-Safe Floating Badges */}
                <div className="relative max-w-3xl mx-auto mt-zintra-9 sm:mt-zintra-11 px-2 sm:px-6">
                    {/* Top-Left Live Pill */}
                    <div
                        aria-hidden="true"
                        className="inline-flex items-center gap-1.5 bg-zintra-primary-on border border-zintra-border/80 rounded-full px-3 py-1 shadow-xs mb-2.5 sm:mb-0 sm:absolute sm:-left-2 sm:top-4 z-20"
                    >
                        <span className="w-2 h-2 rounded-full bg-zintra-success" />
                        <span className="text-[11px] font-semibold text-zintra-ink">
                            Live metrics
                        </span>
                    </div>

                    {/* Top-Right Rating Card */}
                    <div
                        aria-hidden="true"
                        className="absolute right-0 sm:-right-3 -top-2 sm:-top-4 z-20 bg-zintra-success-tint border border-zintra-success-muted/60 rounded-zintra-5 px-3 py-2 sm:px-4 sm:py-3 shadow-sm flex items-center gap-2"
                    >
                        <span className="w-7 h-7 rounded-zintra-3 bg-zintra-success text-zintra-ink flex items-center justify-center shrink-0">
                            <Star className="w-3.5 h-3.5 fill-current" />
                        </span>
                        <div className="text-left">
                            <p className="text-caption sm:text-body-sm font-extrabold text-zintra-ink leading-none">
                                4.9 / 5
                            </p>
                            <p className="text-[10px] text-zintra-ink-muted mt-0.5">
                                Client satisfaction
                            </p>
                        </div>
                    </div>

                    {/* Main Mock Dashboard Frame */}
                    <div className="bg-zintra-primary-on border-2 border-zintra-ink/90 rounded-zintra-6 p-zintra-4 sm:p-zintra-6 shadow-md">
                        <div className="flex items-center justify-between pb-zintra-4 border-b border-zintra-border/60">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-zintra-border" />
                                <span className="w-2.5 h-2.5 rounded-full bg-zintra-border" />
                                <span className="w-2.5 h-2.5 rounded-full bg-zintra-border" />
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full bg-zintra-primary-tint text-zintra-primary text-[11px] font-bold">
                                +47% Activation
                            </span>
                        </div>

                        <div className="mt-zintra-5">
                            <svg
                                viewBox="0 0 400 120"
                                fill="none"
                                className="w-full h-28 sm:h-40 overflow-visible"
                                aria-hidden="true"
                            >
                                <defs>
                                    <linearGradient id="zintraChartFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--color-zintra-primary)" stopOpacity="0.18" />
                                        <stop offset="100%" stopColor="var(--color-zintra-primary)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M0 98 C65 92, 110 76, 175 64 C235 52, 295 36, 400 14 L400 120 L0 120 Z"
                                    fill="url(#zintraChartFill)"
                                />
                                <path
                                    d="M0 98 C65 92, 110 76, 175 64 C235 52, 295 36, 400 14"
                                    stroke="var(--color-zintra-primary)"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="175" cy="64" r="4.5" fill="var(--color-zintra-primary)" />
                                <circle cx="295" cy="36" r="4.5" fill="var(--color-zintra-primary)" />
                                <circle cx="400" cy="14" r="5" fill="var(--color-zintra-secondary)" stroke="var(--color-zintra-ink)" strokeWidth="2" />
                            </svg>
                        </div>
                    </div>

                    {/* Bottom-Left Growth Badge */}
                    <div
                        aria-hidden="true"
                        className="absolute left-0 sm:-left-3 -bottom-4 sm:-bottom-5 z-20 bg-zintra-secondary-tint border border-zintra-secondary-muted/70 rounded-zintra-5 px-3 py-2 sm:px-4 sm:py-3 shadow-sm flex items-center gap-2.5"
                    >
                        <span className="w-7 h-7 rounded-zintra-3 bg-zintra-secondary text-zintra-ink flex items-center justify-center shrink-0">
                            <TrendingUp className="w-3.5 h-3.5" />
                        </span>
                        <div className="text-left">
                            <p className="text-caption sm:text-body-sm font-extrabold text-zintra-ink leading-none">
                                +24%
                            </p>
                            <p className="text-[10px] text-zintra-ink-muted mt-0.5">
                                Conversion lift
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Client Logos Strip */}
            <div className="border-y border-zintra-border/70 py-zintra-4 sm:py-zintra-5 mt-zintra-4">
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 flex items-center justify-between gap-zintra-6 overflow-x-auto no-scrollbar">
                    {clientLogos.map((logo) => (
                        <span
                            key={logo}
                            className="font-display text-body-sm sm:text-body-base font-bold tracking-tight text-zintra-ink-muted/70 shrink-0"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero