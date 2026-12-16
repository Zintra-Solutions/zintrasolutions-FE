import { ArrowUpRight } from "lucide-react";
import Image from "next/image";



const ServiceCard = ({ expertise }) => {
    const { id, title, description, whatYouGet, goodFitFor, imagePlaceholder } = expertise

    return (
        <article className="flex flex-col justify-between bg-zintra-primary-on px-zintra-5 sm:px-zintra-7 pt-zintra-5 sm:pt-zintra-7 pb-zintra-7 sm:pb-zintra-8 rounded-[20px] border border-zintra-border/60">
            <div>
                <div className="relative w-full aspect-16/10 overflow-hidden mb-zintra-6 rounded-zintra-5">
                    <Image
                        src={imagePlaceholder}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 540px"
                        className="w-full h-auto mb-zintra-6 rounded-zintra-5"
                    />

                </div>

                <h3 className="flex flex-col sm:flex-row sm:items-baseline mb-zintra-4 sm:mb-zintra-5 gap-1.5 sm:gap-3">
                    <span className="text-zintra-primary text-caption font-semibold">{id}</span>
                    <span className="font-bold text-h4 text-zintra-ink">{title}</span>
                </h3>

                <p className="text-body-sm sm:text-body-base text-zintra-ink-tint mb-zintra-6">
                    {description}
                </p>

                <div>
                    <h4 className="font-semibold text-zintra-deep-muted mb-zintra-4 uppercase text-caption tracking-wider">
                        What you get
                    </h4>
                    <ul className="mb-zintra-6 grid grid-cols-1 sm:grid-cols-2 text-body-sm text-zintra-ink gap-2.5">
                        {whatYouGet.map((item, index) => (
                            <li key={index} className="flex items-center gap-2">
                                <ArrowUpRight className="w-3.5 h-3.5 text-zintra-primary shrink-0" aria-hidden="true" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div>
                <div className="w-full h-px bg-zintra-deep-tint my-zintra-5 sm:my-zintra-6" />
                <div className="flex flex-col gap-1.5">
                    <h4 className="font-semibold text-zintra-deep-muted uppercase text-caption tracking-wider">
                        A good fit for
                    </h4>
                    <p className="text-body-sm text-zintra-ink">{goodFitFor}</p>
                </div>
            </div>
        </article>
    )
}

export default ServiceCard