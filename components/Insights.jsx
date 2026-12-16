import Image from "next/image"
import Link from "next/link"
import Button from "./ui/Button"

const LatestInsights = () => {
    const posts = [
        {
            category: "Engineering",
            date: "June 2026",
            title: "The case for boring infrastructure on marketing sites",
            image: "https://picsum.photos/seed/zintra-insight-1/700/460",
        },
        {
            category: "Engineering",
            date: "June 2026",
            title: "The case for boring infrastructure on marketing sites",
            image: "https://picsum.photos/seed/zintra-insight-2/700/460",
        },
        {
            category: "Engineering",
            date: "June 2026",
            title: "The case for boring infrastructure on marketing sites",
            image: "https://picsum.photos/seed/zintra-insight-3/700/460",
        },
        {
            category: "Engineering",
            date: "June 2026",
            title: "The case for boring infrastructure on marketing sites",
            image: "https://picsum.photos/seed/zintra-insight-4/700/460",
        },
    ]

    return (
        <section
            id="insights"
            className="bg-zintra-primary-on py-zintra-10 sm:py-zintra-12 lg:py-zintra-13"
        >
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Latest Insights
                </span>
                <h2 className="text-h3 sm:text-h2 lg:text-h1 font-bold tracking-tight text-zintra-ink mt-zintra-5">
                    From our blog
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-zintra-8 mt-zintra-7 sm:mt-zintra-9">
                    {posts.map((post, index) => (
                        <article
                            key={index}
                            className="group flex flex-col sm:bg-zintra-card rounded-zintra-6 overflow-hidden sm:border sm:border-zintra-border transition-colors hover:border-zintra-ink/20"
                        >
                            <Link
                                href="/insights"
                                className="relative block w-full aspect-3/2 overflow-hidden rounded-zintra-6 sm:rounded-none"
                            >
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 560px"
                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </Link>

                            <div className="flex-1 flex flex-col justify-between pt-zintra-4 sm:p-zintra-7">
                                <p className="text-body-sm">
                                    <span className="text-zintra-primary font-bold">
                                        {post.category}
                                    </span>
                                    <span className="text-zintra-ink-muted">
                                        {" "}&middot; {post.date}
                                    </span>
                                </p>

                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-zintra-4 lg:gap-zintra-6 mt-zintra-2 sm:mt-zintra-4">
                                    <Link href="/insights" className="block">
                                        <h3 className="text-h5 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                                            {post.title}
                                        </h3>
                                    </Link>
                                    <div className="hidden sm:block shrink-0">
                                        <Button
                                            href="/insights"
                                            iconRight="/images/nav-arrow.svg"
                                            type="ctaSecondary"
                                            size="iconOnly"
                                        >
                                            Read more
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LatestInsights