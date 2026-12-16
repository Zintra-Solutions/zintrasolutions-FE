import Image from "next/image"

const AboutTeaser = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-tint">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-zintra-8 lg:gap-zintra-11">
                    <div className="lg:col-span-6 flex flex-col items-start">
                        <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                            About us
                        </span>

                        <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink mt-zintra-5 sm:mt-zintra-6">
                            At Zintra, we&apos;re more than just a digital agency
                        </h2>

                        <p className="text-body-sm sm:text-body-base text-zintra-ink-tint mt-zintra-4 sm:mt-zintra-5">
                            We&apos;re your dedicated growth partner. By blending strategy, design, and engineering, we build thoughtful, scalable solutions that help businesses turn big ideas into measurable results.
                        </p>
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
            </div>
        </section>
    )
}

export default AboutTeaser