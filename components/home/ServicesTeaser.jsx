import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { homeServicesPreview } from "@/constants/homeData"
import Button from "../ui/Button"

const ServicesTeaser = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Our expertise
                </span>

                <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink mt-zintra-5 sm:mt-zintra-6">
                    What we can do for you
                </h2>

                <div className="divide-y divide-zintra-border/70 border-b border-zintra-border/70 mt-zintra-6 sm:mt-zintra-9">
                    {homeServicesPreview.map((service) => (
                        <Link
                            key={service.id}
                            href={service.href}
                            className="group py-zintra-6 sm:py-zintra-7 flex items-center justify-between gap-zintra-4"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-zintra-8 flex-1">
                                <div className="flex items-baseline gap-zintra-3 sm:w-64 shrink-0">
                                    <span className="text-caption font-bold text-zintra-primary">
                                        {service.id}
                                    </span>
                                    <h3 className="text-h5 sm:text-h4 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                                        {service.title}
                                    </h3>
                                </div>

                                <p className="text-body-sm sm:text-body-base text-zintra-ink-muted max-w-lg pl-6 sm:pl-0">
                                    {service.description}
                                </p>
                            </div>

                            <ArrowRight
                                className="w-4 h-4 text-zintra-ink-muted group-hover:text-zintra-primary group-hover:translate-x-1 transition-all shrink-0"
                                aria-hidden="true"
                            />
                        </Link>
                    ))}
                </div>

                <div className="mt-zintra-7 sm:mt-zintra-9">
                    <Button
                        href="/services"
                        iconRight="/images/nav-arrow.svg"
                        type="ctaSecondary"
                        size="iconOnly"
                        className="bg-zintra-secondary-tint/50"
                    >
                        Learn more
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default ServicesTeaser