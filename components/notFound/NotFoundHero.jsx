'use client'

import Link from "next/link"
import { Search, MapPin, ArrowUpRight, X } from "lucide-react"
import { useNotFoundSearch } from "@/hooks/useNotFoundSearch"
import Button from "../ui/Button"

const NotFoundHero = () => {
    const {
        query,
        setQuery,
        trimmedQuery,
        results,
        isFocused,
        setIsFocused,
        handleSearchSubmit,
        clearSearch,
    } = useNotFoundSearch()

    return (
        <section className="relative overflow-hidden bg-zintra-primary-tint/30">
            {/* Subtle Concentric Rings Background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
                <div className="w-85 h-85 sm:w-140 sm:h-140 lg:w-190 lg:h-190 rounded-full border border-zintra-primary/8" />
                <div className="absolute w-125 h-125 sm:w-195 sm:h-195 lg:w-260 lg:h-260 rounded-full border border-zintra-primary/6" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-11 sm:py-zintra-12 lg:py-zintra-13 flex flex-col items-center text-center">
                {/* Top-Left Floating Status Card (Desktop) */}
                <div
                    aria-hidden="true"
                    className="hidden lg:block absolute left-10 xl:left-16 top-24 -rotate-6 bg-zintra-primary-on border border-zintra-border/80 rounded-zintra-5 p-zintra-4 shadow-md text-left w-44"
                >
                    <p className="text-[10px] font-medium text-zintra-ink-muted">
                        Page status
                    </p>
                    <p className="flex items-center gap-1.5 text-caption font-bold text-zintra-ink mt-1">
                        <span className="w-2 h-2 rounded-full bg-zintra-secondary shrink-0" />
                        Not found
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-zintra-surface mt-2.5 overflow-hidden">
                        <div className="w-1/2 h-full rounded-full bg-zintra-primary" />
                    </div>
                </div>

                {/* Right Floating Location Card (Desktop) */}
                <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center gap-3 absolute right-8 xl:right-14 top-56 rotate-12 bg-zintra-secondary-tint border border-zintra-secondary-muted/60 rounded-zintra-5 p-zintra-4 shadow-md text-left"
                >
                    <span className="w-9 h-9 rounded-zintra-4 bg-zintra-ink text-zintra-primary-on flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                        <p className="text-[10px] font-medium text-zintra-ink-muted">
                            You are here
                        </p>
                        <p className="text-caption font-bold text-zintra-ink">
                            Off the map
                        </p>
                    </div>
                </div>

                {/* Error 404 Badge */}
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Error 404
                </span>

                {/* Large 404 Numeral */}
                <p
                    aria-label="404"
                    className="font-display font-extrabold text-[56px] sm:text-[120px] lg:text-[184px] leading-none tracking-tight select-none mt-zintra-5 sm:mt-zintra-6"
                >
                    <span className="text-zintra-primary">4</span>
                    <span className="text-zintra-success">0</span>
                    <span className="text-zintra-primary">4</span>
                </p>

                {/* Headline */}
                <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-2 tracking-tight text-zintra-ink max-w-3xl mt-zintra-4 sm:mt-zintra-5">
                    This page has moved on.
                    <span className="block text-zintra-primary">
                        Let&apos;s get you back on track.
                    </span>
                </h1>

                {/* Supporting Copy */}
                <p className="text-body-sm sm:text-body-base text-zintra-ink-muted max-w-md mt-zintra-5">
                    The link may be broken, or the page may have been moved or renamed. Search for what you need, or pick up from one of the pages below.
                </p>

                {/* Search Form */}
                <div className="relative w-full max-w-lg mt-zintra-7 sm:mt-zintra-8">
                    <form
                        onSubmit={handleSearchSubmit}
                        role="search"
                        className="flex items-center gap-2 w-full bg-zintra-primary-on border border-[#E2E5EC] focus-within:border-zintra-primary rounded-full p-2 pl-zintra-5 mb-10 shadow-2xs transition-colors"
                    >
                        <Search
                            className="w-4 h-4 text-zintra-ink-muted shrink-0"
                            aria-hidden="true"
                        />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
                            placeholder="Search services, projects or insights"
                            aria-label="Search services, projects or insights"
                            className="w-full min-w-0 bg-transparent text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/80 focus:outline-none"
                        />
                        {trimmedQuery && (
                            <button
                                type="button"
                                onClick={clearSearch}
                                aria-label="Clear search"
                                className="p-1 text-zintra-ink-muted hover:text-zintra-ink"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            type="submit"
                            className="shrink-0 bg-zintra-primary hover:bg-zintra-primary-hover text-zintra-primary-on text-body-sm font-semibold px-zintra-8 py-zintra-4 rounded-full transition-colors "
                        >
                            Search
                        </button>
                    </form>

                    {/* Live Search Results Dropdown */}
                    {isFocused && trimmedQuery && (
                        <div className="absolute left-0 right-0 mt-2 bg-zintra-primary-on border border-zintra-border rounded-zintra-5 shadow-lg overflow-hidden text-left z-30">
                            {results.length > 0 ? (
                                <ul className="divide-y divide-zintra-border/60">
                                    {results.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="flex items-center justify-between gap-3 px-zintra-5 py-zintra-3.5 hover:bg-zintra-primary-tint/50 transition-colors"
                                            >
                                                <div>
                                                    <p className="text-body-sm font-bold text-zintra-ink">
                                                        {item.title}
                                                    </p>
                                                    <p className="text-caption text-zintra-ink-muted">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <ArrowUpRight className="w-4 h-4 text-zintra-primary shrink-0" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="px-zintra-5 py-zintra-4 text-body-sm text-zintra-ink-muted">
                                    No exact matches for &ldquo;{query}&rdquo;. Try searching{" "}
                                    <Link
                                        href="/services"
                                        className="text-zintra-primary font-semibold underline text-body-sm"
                                    >
                                        Services
                                    </Link>{" "}
                                    or{" "}
                                    <Link
                                        href="/work"
                                        className="text-zintra-primary font-semibold underline text-body-sm"
                                    >
                                        Work
                                    </Link>
                                    .
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Back to Home CTA */}
                <div className="mt-zintra-6 sm:mt-zintra-7">
                    <Button
                        href="/"
                        iconRight="/images/nav-arrow.svg"
                        type="ctaPrimary"
                        size="iconOnly"
                    >
                        Back to home
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default NotFoundHero