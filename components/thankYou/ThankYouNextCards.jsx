import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckSquare } from "lucide-react"
import { helpfulChecklistItems } from "@/constants/thankYouData"
import Button from "../ui/Button"

const ThankYouNextCards = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-10 lg:py-zintra-10 bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        Why we exist
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-4 lg:gap-zintra-12 mb-zintra-8 sm:mb-zintra-10 pb-10">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink lg:max-w-md">
                        A clear purpose behind every project.
                    </h2>
                    <p className="text-body-sm sm:text-body-base text-zintra-ink-muted lg:max-w-xs">
                        The first conversation is about understanding where you are and what you need next.
                    </p>
                </div>

                {/* 3-Card Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-zintra-6 sm:gap-zintra-7">
                    {/* Card 1: Dark Book Intro Call Card */}
                    <article className="bg-zintra-ink text-zintra-primary-on rounded-zintra-6 p-zintra-7 sm:p-zintra-8 flex flex-col justify-between min-h-88">
                        <div className="flex flex-col justify-between gap-3 mb-zintra-6">
                            <p className="text-[11px] uppercase tracking-wider font-bold text-zintra-secondary">
                                Skip the back-and-forth
                            </p>
                            <h3 className="text-h5 font-bold mt-zintra-3">
                                Book your intro call now.
                            </h3>
                            <p className="text-body-sm text-zintra-primary-on/75 mt-zintra-3">
                                Pick a time that suits you and we&apos;ll come prepared with your brief.
                            </p>
                        </div>

                        <div className="mt-zintra-8">
                            <Button
                                href="/contact"
                                iconRight="/images/nav-arrow.svg"
                                type="ctaSecondary"
                                size="iconOnly"
                                className="bg-zintra-primary-on text-zintra-ink border-transparent hover:bg-zintra-surface-tint"
                            >
                                Learn more
                            </Button>
                        </div>
                    </article>

                    {/* Card 2: Helpful Checklist Card */}
                    <article className="bg-zintra-primary-on border border-zintra-primary/10 rounded-zintra-6 p-zintra-7 sm:p-zintra-8 flex flex-col justify-between min-h-88">
                        <div>
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-zintra-4 bg-zintra-primary-tint text-zintra-primary">
                                <CheckSquare className="w-5 h-5" aria-hidden="true" />
                            </span>

                            <h3 className="text-h5 font-bold text-zintra-ink mt-zintra-6">
                                Helpful to have ready
                            </h3>

                            <ul className="space-y-2.5 mt-zintra-4 text-body-sm text-zintra-ink-tint">
                                {helpfulChecklistItems.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <span
                                            aria-hidden="true"
                                            className="w-1.5 h-1.5 rounded-full bg-zintra-ink-muted mt-2 shrink-0"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-caption text-zintra-ink-muted mt-zintra-6">
                            Optional. Bring the challenge as it is.
                        </p>
                    </article>

                    {/* Card 3: Work Preview Card */}
                    <Link
                        href="/work"
                        className="group bg-zintra-primary-on border border-zintra-primary/10 hover:border-zintra-ink/25 rounded-zintra-6 overflow-hidden flex flex-col justify-between min-h-88 transition-all duration-200 hover:shadow-sm"
                    >
                        <div className="relative w-full h-52 bg-zintra-primary overflow-hidden">
                            <Image
                                src="/images/work/nextgen.png"
                                alt="NexGen Finance preview"
                                fill
                                sizes="(max-width: 1024px) 100vw, 360px"
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                        </div>

                        <div className="p-zintra-6 sm:p-zintra-7 flex-1 flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-3 mb-zintra-2">
                                <h3 className="text-h5 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                                    See what we&apos;ve built
                                </h3>
                                <span className="inline-flex items-center justify-center px-3 py-3 rounded-full border border-zintra-border text-zintra-ink group-hover:bg-zintra-ink group-hover:text-zintra-primary-on group-hover:border-zintra-ink transition-colors shrink-0">
                                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </span>
                            </div>

                            <p className="text-body-sm text-zintra-ink-muted">
                                Projects across fintech, wellness, payments and healthcare.
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default ThankYouNextCards