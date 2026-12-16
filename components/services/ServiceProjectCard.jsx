'use client'

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const ServiceProjectCard = ({ project }) => {
    const pathname = usePathname()
    const { title, description, tags, imagePlaceholder, link } = project
    const visibleTags = pathname === "/services" ? tags.slice(0, 2) : tags

    return (
        <article className="group rounded-[20px]">
            <Link
                href={link}
                className="relative block w-full aspect-4/3 overflow-hidden mb-zintra-5 sm:mb-zintra-6 rounded-zintra-6"
            >
                <Image
                    src={imagePlaceholder}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
            </Link>

            <div>
                <div className="flex justify-between items-center gap-4 mb-zintra-2">
                    <Link href={link}>
                        <h3 className="text-h4 sm:text-h3 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                            {title}
                        </h3>
                    </Link>

                    <Link
                        href={link}
                        aria-label={`View ${title} project`}
                        className="hidden sm:inline-flex items-center justify-center px-3 py-1 rounded-full border border-zintra-border text-zintra-ink hover:bg-zintra-ink hover:text-zintra-primary-on hover:border-zintra-ink shrink-0 transition-colors"
                    >
                        <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                </div>

                <p className="text-body-sm sm:text-body-base text-zintra-ink-muted">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2 mt-zintra-4">
                    {visibleTags.map((tag, index) => (
                        <span
                            key={index}
                            className="bg-zintra-primary-on text-zintra-ink-tint border border-zintra-border/70 text-[12px] sm:text-[13px] px-zintra-4 py-zintra-1.5 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    )
}

export default ServiceProjectCard