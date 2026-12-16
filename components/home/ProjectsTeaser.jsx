import Image from "next/image"
import Link from "next/link"
import { homeProjectsPreview } from "@/constants/homeData"
import Button from "../ui/Button"

const ProjectsTeaser = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on border-t border-zintra-ink/10">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Selected work
                </span>

                <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink mt-zintra-5 sm:mt-zintra-6">
                    Projects we&apos;ve worked on
                </h2>

                {/* Mobile Peeking Carousel -> Desktop 3-Col Grid */}
                <div className="flex md:grid md:grid-cols-3 gap-zintra-4 sm:gap-zintra-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-zintra-5 px-zintra-5 md:mx-0 md:px-0 no-scrollbar mt-zintra-7 sm:mt-zintra-9">
                    {homeProjectsPreview.map((project) => (
                        <Link
                            key={project.id}
                            href={project.href}
                            className="group relative w-[82%] sm:w-[60%] md:w-full shrink-0 snap-start aspect-4/3 rounded-zintra-6 overflow-hidden bg-zintra-ink"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 768px) 82vw, 360px"
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-transparent"
                            />
                            <div className="relative z-10 p-zintra-5 sm:p-zintra-6 text-zintra-primary-on">
                                <h3 className="text-h5 sm:text-h4 font-bold">
                                    {project.title}
                                </h3>
                                <p className="text-caption sm:text-body-sm text-white/80 mt-0.5">
                                    {project.subtitle}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-zintra-7 sm:mt-zintra-9">
                    <Button
                        href="/work"
                        iconRight="/images/nav-arrow.svg"
                        type="ctaSecondary"
                        size="iconOnly"
                        className="bg-zintra-secondary-tint/50"
                    >
                        Read more
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default ProjectsTeaser