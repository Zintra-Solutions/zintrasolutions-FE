import Image from "next/image"
import { aboutFacts } from "@/constants/aboutData"

const AboutStory = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-tint">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        Our story
                    </p>
                </div>

                {/* Top Story Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-zintra-8 lg:gap-zintra-11">
                    <div className="lg:col-span-6">
                        <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                            We started Zintra to close the gap between good-looking and good for business.
                        </h2>

                        <div className="space-y-zintra-5 mt-zintra-6 text-body-sm sm:text-body-base text-zintra-ink-tint">
                            <p>
                                Too many digital projects end up one of two ways: beautifully presented with nothing underneath, or solidly engineered with no care for how they feel to use.
                            </p>
                            <p>
                                Zintra is our answer to both. A small, senior team across design, product and engineering — focused on getting the thinking right first, then building things that hold up.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="relative w-full aspect-4/3 overflow-hidden rounded-zintra-6 bg-zintra-ink">
                            <Image
                                src="/images/work/outside.png"
                                alt="Zintra product showcase"
                                fill
                                sizes="(max-width: 1024px) 100vw, 540px"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-zintra-primary/15 mt-zintra-9 sm:mt-zintra-10 mb-zintra-4 sm:mb-zintra-10" />

                {/* 4 Agency Facts: Single-Column with Dividers on Mobile, 2/4 Cols on Larger Screens */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y divide-zintra-primary/15 sm:divide-y-0 sm:gap-x-zintra-6 sm:gap-y-zintra-7">
                    {aboutFacts.map((fact) => (
                        <div key={fact.label} className="py-zintra-5 sm:py-0">
                            <p className="text-eyebrow uppercase font-semibold tracking-wider text-zintra-ink-muted mb-zintra-2">
                                {fact.label}
                            </p>
                            {fact.highlight ? (
                                <p className="font-display text-h2 sm:text-h1 font-extrabold text-zintra-primary">
                                    {fact.value}
                                </p>
                            ) : (
                                <p className="text-body-sm sm:text-body-base font-medium text-zintra-ink">
                                    {fact.value}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AboutStory