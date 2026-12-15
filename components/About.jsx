import Image from "next/image";

const About = () => {
    return (
        <section id="about" className="bg-zintra-primary-tint">
            <div className="max-w-6xl mx-auto px-zintra-7 py-zintra-13">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary zintra-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-5">
                    About us
                </span>

                <div className="flex flex-col md:flex-row items-start justify-between gap-zintra-7 md:gap-zintra-9 mt-zintra-5">
                    <h2 className="text-3xl sm:text-4xl lg:zintra-h1 font-bold tracking-tight text-zintra-ink md:w-[52%]">
                        At Zintra, we&apos;re more than just a digital agency
                    </h2>
                    <p className="zintra-body-base text-zintra-ink-tint md:w-[48%]">
                        We&apos;re your dedicated partners in finding the perfect property. With a passion for excellence and a commitment to personalized service, we&apos;re here to turn your real estate dreams into reality.
                    </p>
                </div>

                <div className="relative h-72 sm:h-104 lg:h-140.5 w-full overflow-hidden mt-zintra-10 rounded-zintra-7">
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