


import Image from "next/image"
import Link from "next/link"
import { homeBlogPreview } from "@/constants/homeData"

const BlogTeaser = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on border-t border-zintra-ink/10">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Latest insights
                </span>

                <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink mt-zintra-5 sm:mt-zintra-6">
                    From our blog
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-zintra-7 sm:gap-zintra-6 mt-zintra-7 sm:mt-zintra-9">
                    {homeBlogPreview.map((post) => (
                        <article key={post.id} className="group">
                            <Link href={post.href} className="block">
                                <div className="relative w-full aspect-4/3 rounded-zintra-6 overflow-hidden bg-zintra-surface mb-zintra-4">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                </div>

                                <p className="flex items-center gap-1.5 text-caption font-medium mb-zintra-2">
                                    <span className="text-zintra-primary font-semibold">
                                        {post.category}
                                    </span>
                                    <span className="text-zintra-ink-muted">&middot;</span>
                                    <span className="text-zintra-ink-muted">
                                        {post.readTime}
                                    </span>
                                </p>

                                <h3 className="text-h5 font-bold text-zintra-ink group-hover:text-zintra-primary transition-colors">
                                    {post.title}
                                </h3>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BlogTeaser