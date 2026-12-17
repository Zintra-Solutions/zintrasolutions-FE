import Button from "../ui/Button"

const AboutHero = () => {
    const chartBars = [
        { height: "h-7", active: false },
        { height: "h-12", active: false },
        { height: "h-9", active: false },
        { height: "h-13", active: false },
        { height: "h-16", active: true },
        { height: "h-20", active: true },
    ]

    return (
        <section className="bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-10 sm:py-zintra-11 lg:py-zintra-12">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    About us
                </span>

                {/* Split Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-6 lg:gap-zintra-10 mt-zintra-6 sm:mt-zintra-8">
                    <div className="lg:flex-2">
                        <h1 className="font-extrabold text-h2 sm:text-display-2 lg:text-display-2 tracking-tight text-zintra-ink">
                            Built by people who{" "} <br/>
                            <span className="text-zintra-primary">
                                care about the outcome
                            </span>
                        </h1>
                    </div>

                    <div className="lg:flex-1 max-w-md lg:max-w-none">
                        <p className="text-body-sm sm:text-body-base text-zintra-ink-tint">
                            Zintra is a digital agency of designers, strategists and engineers building products that look right, work properly and earn their place.
                        </p>

                        <div className="flex items-center justify-between gap-zintra-4 mt-zintra-7 sm:mt-zintra-8">
                            <Button
                                href="/contact"
                                iconRight="/images/nav-arrow.svg"
                                type="ctaPrimary"
                                size="iconOnly"
                            >
                                Let&apos;s talk
                            </Button>

                            <a
                                href="#team"
                                className="text-body-sm font-medium text-zintra-ink-tint hover:text-zintra-primary transition-colors whitespace-nowrap"
                            >
                                Read our story &darr;
                            </a>
                        </div>
                    </div>
                </div>

                {/* 3-Card Bento Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-zintra-5 sm:gap-zintra-6 mt-zintra-9 sm:mt-zintra-11">
                    {/* Card 1: Royal Blue Brand Pillar Card */}
                    <div className="relative overflow-hidden md:col-span-2 lg:col-span-6 bg-zintra-primary text-zintra-primary-on rounded-zintra-6 p-zintra-6 sm:p-zintra-8 flex flex-col justify-between min-h-68">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-18 -bottom-18 w-70 h-70 rounded-full border border-white/15"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full border border-white/15"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-6 -bottom-6 w-36 h-36 rounded-full border border-white/15"
                        />

                        <p className="text-eyebrow uppercase tracking-wider text-white/70 font-semibold">
                            HOW WE THINK
                        </p>

                        <h2 className="text-h2 sm:text-h1 font-extrabold leading-tight my-zintra-6">
                            Strategy.
                            <span className="block">Design.</span>
                            <span className="block">Technology.</span>
                        </h2>

                        <div className="relative z-10 flex flex-wrap items-center gap-zintra-2">
                            <span className="px-zintra-4 py-zintra-1 rounded-full text-caption font-medium bg-white/15 text-white">
                                One team
                            </span>
                            <span className="px-zintra-4 py-zintra-1 rounded-full text-caption font-medium bg-white/15 text-white">
                                One brief
                            </span>
                            <span className="px-zintra-4 py-zintra-1 rounded-full text-caption font-semibold bg-zintra-secondary text-zintra-secondary-on">
                                Measurable growth
                            </span>
                        </div>
                    </div>

                    {/* Card 2: Design Review UI Card */}
                    <div className="lg:col-span-3 bg-zintra-secondary-tint rounded-zintra-6 p-zintra-6 flex flex-col justify-between min-h-68">
                        <p className="text-eyebrow uppercase tracking-wider text-zintra-ink-muted font-semibold mb-zintra-4">
                            FROM FIRST IDEA
                        </p>

                        <div className="bg-zintra-primary-on rounded-zintra-5 p-zintra-4 shadow-xs border border-zintra-border/60">
                            <div className="flex items-center justify-between gap-2 mb-zintra-3">
                                <span className="text-caption font-bold text-zintra-ink">
                                    Project brief
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zintra-primary-tint text-zintra-primary">
                                    Discovery
                                </span>
                            </div>

                            <div className="space-y-2 mb-zintra-4">
                                <div className="h-2 w-full rounded-full bg-zintra-deep-tint mt-4" />
                                <div className="h-2 w-3/4 rounded-full bg-zintra-deep-tint my-4" />
                                <div className="h-2 w-full rounded-full bg-zintra-deep-tint mb-4" />
                            </div>

                            <div className="flex items-center justify-between pt-zintra-4">
                                <div className="flex space-x-2">
                                    <span className="w-5 h-5 rounded-full bg-zintra-primary ring-2 ring-white" />
                                    <span className="w-5 h-5 rounded-full bg-zintra-success ring-2 ring-white" />
                                    <span className="w-5 h-5 rounded-full bg-zintra-secondary ring-2 ring-white" />
                                </div>
                               
                            </div>
                        </div>

                        <p className="text-body-sm font-semibold text-zintra-ink mt-zintra-5">
                            A shared brief before a single pixel.
                        </p>
                    </div>

                    {/* Card 3: Monthly Performance Chart Card */}
                    <div className="lg:col-span-3 bg-zintra-primary-tint rounded-zintra-6 p-zintra-6 flex flex-col justify-between min-h-68">
                        <p className="text-eyebrow uppercase tracking-wider text-zintra-ink-muted font-semibold mb-zintra-4">
                           From first idea
                        </p>

                        <div className="bg-zintra-primary-on rounded-zintra-5 p-zintra-4 shadow-xs border border-zintra-border/60">
                            <div className="flex items-center justify-between mb-zintra-4">
                                <span className="text-caption font-bold text-zintra-ink">
                                    Product performance
                                </span>
                                <span className="text-[11px] font-bold text-zintra-primary">
                                    +84%
                                </span>
                            </div>

                            <div className="flex items-end justify-between gap-2 h-22 pt-2">
                                {chartBars.map((bar, index) => (
                                    <div
                                        key={index}
                                        className={`flex-1 rounded-t-zintra-2 ${bar.height} ${bar.active
                                                ? "bg-zintra-primary"
                                                : "bg-zintra-primary-muted/60"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>

                        <p className="text-body-sm font-semibold text-zintra-ink mt-zintra-5">
                            Launches judged by the numbers they move.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutHero