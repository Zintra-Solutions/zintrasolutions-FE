import Image from "next/image"
import Link from "next/link"
import Carousel from "./selectedWork/Carousel"

const SelectedWork = () => {
    const projects = [
        { name: "NexGen FinTech", subtitle: "Mobile App & Infrastructure", desc: "200% INCREASE IN CONVERSION", image: "/images/black.jpg", staggered: false },
        { name: "Aura Wellness", subtitle: "Health & Fitness", desc: "150% USER ENGAGEMENT", image: "/images/black.jpg", staggered: true },
        { name: "505 Arctic", subtitle: "E-Commerce Platform", desc: "90% RETENTION RATE", image: "/images/black.jpg", staggered: false },
        { name: "505 Arctic Retail", subtitle: "E-Commerce Platform", desc: "90% RETENTION RATE", image: "/images/black.jpg", staggered: true },
    ]

    return (
        <section id="work" className="relative py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface-tint overflow-x-clip">
            <div className="relative max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 mb-zintra-5 rounded-zintra-4">
                    Selected work
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-y-zintra-6 sm:gap-x-zintra-6">
                    <h2 className="row-start-1 col-start-1 text-h3 sm:text-h2 lg:text-h1 font-bold tracking-tight text-zintra-ink">
                        Projects we&apos;ve worked on
                    </h2>

                    <div className="row-start-2 col-span-full mt-zintra-2 sm:mt-zintra-4">
                        <Carousel projects={projects} />
                    </div>

                    <Link
                        href="/work"
                        className="row-start-3 sm:row-start-1 sm:col-start-2 sm:justify-self-end inline-flex items-center gap-4 bg-zintra-secondary-tint/40 sm:bg-zintra-primary-on border border-zintra-border hover:border-zintra-ink/30 w-fit text-zintra-ink font-medium py-zintra-2 ps-zintra-6 pe-zintra-2 rounded-full shrink-0 transition-colors"
                    >
                        See more
                        <span className="bg-zintra-secondary w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0">
                            <Image src="/images/nav-arrow.svg" width={12} height={12} alt="" />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default SelectedWork