"use client"

import ArrowRightSmallIcon from "@/components/icons/ArrowRightSmallIcon"
import Button from "./ui/Button"

const Insights = () => {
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
        <section id="services" className="bg-white py-zintra-13">
            <div className="max-w-6xl mx-auto px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary text-zintra-primary text-body-sm px-zintra-5 py-zintra-2 rounded-zintra-5">
                    Services we offer
                </span>

                <div className="flex items-center justify-between gap-zintra-6 mt-zintra-5">
                    <h2 className="text-h1 font-bold">What we can do for you</h2>
                    <Button iconRight="/images/nav-arrow.svg" type="ctaSecondary" size="iconOnly" >
                        Learn More
                    </Button>
                </div>

                <div className="relative mt-zintra-9 border-t border-zintra-ink/10" >
                    {capabilities.map((item) => (
                        <div
                            key={item.number}
                            className="relative z-10 flex flex-wrap items-center py-zintra-10 border-b border-zintra-ink/10 gap-zintra-6 cursor-pointer transition-all duration-700 ease-out"
                        >
                            <span className="text-body-base text-zintra-ink-muted w-8">{item.number}</span>
                            <h3 className="text-h4 font-bold w-full sm:w-64 shrink-0">{item.title}</h3>
                            <p className="text-body-base text-zintra-ink-muted flex-1 sm:text-center">
                                {item.description}
                            </p>
                            <ArrowRightSmallIcon className="w-4 h-4 text-zintra-primary shrink-0" />
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}
export default Insights