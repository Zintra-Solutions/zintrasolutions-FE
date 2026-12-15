"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"

const Testimonial = () => {
    const pathname = usePathname()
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

    // Duplicated once so the marquee's -50% translate loops seamlessly
    const loop = [...testimonials, ...testimonials]

    return (
        <section className="py-zintra-13 bg-white overflow-hidden">

            {pathname === "/" && (
                <div className="max-w-6xl mx-auto px-zintra-7">
                    <span className="inline-flex items-center border border-zintra-primary text-zintra-primary text-body-sm px-zintra-5 py-zintra-2 rounded-zintra-5">
                        Testimonials
                    </span>
                    <h2 className="text-h1 font-bold mt-zintra-5">Hear from our clients</h2>
                </div>

            )}

            {pathname === "/services" && (
                <div className="max-w-6xl mx-auto px-zintra-7">
                    <div className="mb-zintra-5">
                        <p className="flex items-center gap-2.5 uppercase font-semibold text-xs">
                            <span className="inline-flex justify-center items-center bg-zintra-primary w-2 h-2 rounded-full" />
                            what our client have to say
                        </p>
                    </div>

                    <div className="flex items-center mb-zintra-9">
                        <h1 className="font-extrabold text-h1 flex-1">Hear from our clients</h1>
                    </div>
                </div>
            )}

            <div className="relative mt-zintra-9">
                <div className="carousel flex w-max gap-zintra-7 px-zintra-7 hover:[animation-play-state:paused]">
                    {loop.map((testimonial, index) => (
                        <div
                            key={index}
                            className="w-95 sm:w-130 shrink-0 bg-zintra-primary-tint rounded-zintra-6 p-zintra-9"
                        >
                            <p className="text-h4 font-medium leading-snug">&ldquo;{testimonial.quote}&rdquo;</p>
                            <div className="flex items-center gap-zintra-5 mt-zintra-8">
                                <Image
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    width={48}
                                    height={48}
                                    className="rounded-full"
                                />
                                <div>
                                    <p className="text-body-base font-bold">{testimonial.name}</p>
                                    <p className="text-body-sm text-zintra-ink-muted">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Testimonial