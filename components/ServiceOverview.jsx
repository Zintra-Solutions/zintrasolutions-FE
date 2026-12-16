import Link from "next/link"
import ArrowRightSmallIcon from "@/components/icons/ArrowRightSmallIcon"
import Button from "./ui/Button"

const ServiceOverview = () => {
    const capabilities = [
        {
            number: "01",
            title: "Product Design",
            description: "Research, UX and Interface design that take product from fuzzy design to shipped feature",
        },
        {
            number: "02",
            title: "Web Development",
            description: "Fast, accessible marketing sites and web platforms, built to be maintained",
        },
        {
            number: "03",
            title: "Branding",
            description: "Identity systems, voice and guidelines that hold together everywhere your product shows up",
        },
    ]

    return (
        <section id="services" className="bg-zintra-primary-on py-zintra-10 sm:py-zintra-12 lg:py-zintra-13">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Services we offer
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-y-zintra-6 sm:gap-x-zintra-6 mt-zintra-5">
                    <h2 className="row-start-1 col-start-1 text-h3 sm:text-h2 lg:text-h1 font-bold tracking-tight text-zintra-ink">
                        What we can do for you
                    </h2>

                    <div className="row-start-3 sm:row-start-1 sm:col-start-2 sm:justify-self-end shrink-0">
                        <Button
                            href="/services"
                            iconRight="/images/nav-arrow.svg"
                            type="ctaSecondary"
                            size="iconOnly"
                            className="bg-zintra-secondary-tint/40 sm:bg-transparent"
                        >
                            Learn More
                        </Button>
                    </div>

                    <div className="row-start-2 col-span-full mt-zintra-2 sm:mt-zintra-4 border-t border-zintra-ink/10">
                        {capabilities.map((item) => (
                            <Link
                                key={item.number}
                                href="/services"
                                className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[48px_220px_1fr_auto] items-center gap-x-zintra-4 sm:gap-x-zintra-6 gap-y-zintra-2 py-zintra-6 sm:py-zintra-8 lg:py-zintra-10 px-zintra-2 -mx-zintra-2 rounded-zintra-4 border-b border-zintra-ink/10 hover:bg-zintra-surface-tint/70 transition-colors duration-200"
                            >
                                <span className="text-body-sm sm:text-body-base text-zintra-ink-muted">
                                    {item.number}
                                </span>

                                <h3 className="text-h5 sm:text-h4 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                                    {item.title}
                                </h3>

                                <p className="col-start-2 col-span-1 md:col-auto text-body-sm sm:text-body-base text-zintra-ink-muted">
                                    {item.description}
                                </p>

                                <ArrowRightSmallIcon className="row-start-1 row-span-2 col-start-3 md:row-auto md:col-auto self-center w-4 h-4 text-zintra-primary shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceOverview