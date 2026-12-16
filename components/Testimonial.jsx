"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"

const Testimonial = () => {
    const pathname = usePathname()
    const isServicesPage = pathname === "/services"

    const testimonials = [
        {
            quote:
                "Zintra rebuilt our checkout in nine weeks and treated our conversion rate like it was their own KPI. Best external team we've worked with.",
            name: "Maya Adeyemi",
            role: "VP Product, Aura Wellness",
            avatar: "https://i.pravatar.cc/150?img=47",
        },
        {
            quote:
                "Zintra rebuilt our checkout in nine weeks and treated our conversion rate like it was their own KPI. Best external team we've worked with.",
            name: "Maya Adeyemi",
            role: "VP Product, Aura Wellness",
            avatar: "https://i.pravatar.cc/150?img=47",
        },
        {
            quote:
                "Zintra rebuilt our checkout in nine weeks and treated our conversion rate like it was their own KPI. Best external team we've worked with.",
            name: "Maya Adeyemi",
            role: "VP Product, Aura Wellness",
            avatar: "https://i.pravatar.cc/150?img=47",
        },
    ]

    const renderCard = (testimonial, key, isStacked = false) => (
        <article
            key={key}
            className={`${isStacked
                    ? "w-full"
                    : "w-75 sm:w-110 lg:w-130 shrink-0"
                } flex flex-col justify-between bg-zintra-primary-tint rounded-zintra-6 p-zintra-6 sm:p-zintra-8 lg:p-zintra-9`}
        >
            <p className="text-h5 sm:text-h4 font-medium leading-snug text-zintra-ink">
                &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="flex items-center gap-zintra-4 sm:gap-zintra-5 mt-zintra-7 sm:mt-zintra-8">
                <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0"
                />
                <div>
                    <p className="text-body-sm sm:text-body-base font-bold text-zintra-ink">
                        {testimonial.name}
                    </p>
                    <p className="text-caption sm:text-body-sm text-zintra-ink-muted">
                        {testimonial.role}
                    </p>
                </div>
            </div>
        </article>
    )

    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on overflow-hidden">
            {pathname === "/" && (
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                    <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                        Testimonials
                    </span>
                    <h2 className="text-h3 sm:text-h2 lg:text-h1 font-bold tracking-tight text-zintra-ink mt-zintra-5">
                        Hear from our clients
                    </h2>
                </div>
            )}

            {isServicesPage && (
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                    <div className="mb-zintra-4 sm:mb-zintra-5">
                        <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                            <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                            What our clients have to say
                        </p>
                    </div>

                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        Hear from our clients
                    </h2>
                </div>
            )}

            {/* Mobile Vertical Stack on /services */}
            {isServicesPage && (
                <div className="sm:hidden max-w-6xl mx-auto px-zintra-5 mt-zintra-7 flex flex-col gap-zintra-5">
                    {testimonials.slice(0, 2).map((testimonial, index) =>
                        renderCard(testimonial, `mobile-${index}`, true)
                    )}
                </div>
            )}

            {/* Horizontal Marquee (All screens on /, sm+ on /services) */}
            <div className={`${isServicesPage ? "hidden sm:block" : ""} relative mt-zintra-8 sm:mt-zintra-9`}>
                <div className="carousel flex w-max hover:[animation-play-state:paused]">
                    <div className="flex shrink-0 items-stretch gap-zintra-5 sm:gap-zintra-7 pr-zintra-5 sm:pr-zintra-7">
                        {testimonials.map((testimonial, index) =>
                            renderCard(testimonial, `primary-${index}`)
                        )}
                    </div>

                    <div
                        aria-hidden="true"
                        className="flex shrink-0 items-stretch gap-zintra-5 sm:gap-zintra-7 pr-zintra-5 sm:pr-zintra-7"
                    >
                        {testimonials.map((testimonial, index) =>
                            renderCard(testimonial, `clone-${index}`)
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial