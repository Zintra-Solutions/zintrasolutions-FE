import Image from "next/image";

const About = () => {
    return (
        <section id="about" className="bg-zintra-primary-tint">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-10 sm:py-zintra-12 lg:py-zintra-13">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    About us
                </span>

                <div className="flex flex-col md:flex-row items-start justify-between gap-zintra-4 sm:gap-zintra-7 md:gap-zintra-9 mt-zintra-5">
                    <h2 className="text-h3 sm:text-h2 lg:text-h1 font-bold tracking-tight text-zintra-ink md:w-[52%]">
                        At Zintra, we&apos;re more than just a digital agency
                    </h2>
                    <p className="text-body-sm sm:text-body-base text-zintra-ink-tint md:w-[48%]">
                        We&apos;re your dedicated growth partner. By blending strategy, design, and engineering, we build thoughtful, scalable solutions that help businesses turn big ideas into measurable results.
                    </p>
                </div>

                <div className="relative h-56 sm:h-96 lg:h-140.5 w-full overflow-hidden mt-zintra-7 sm:mt-zintra-10 rounded-zintra-6">
                    <Image
                        src="/images/black.jpg"
                        alt="About Zintra"
                        fill
                        sizes="(max-width: 1152px) 100vw, 1152px"
                        className="object-cover object-center"
                    />
                </div>
            </div>
        </section>
    );
};

export default About;