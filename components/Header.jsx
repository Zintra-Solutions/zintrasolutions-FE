'use client'

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import Button from "./ui/Button"

const Header = () => {
    const pathname = usePathname()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const navlinks = [
        { link: "Home", href: "/" },
        { link: "Services", href: "/services" },
        { link: "Work", href: "/work" },
        { link: "Company", href: "/about" },
        // { link: "Insights", href: "/insights" },
    ]

    const links = navlinks.map((navlink) => ({
        ...navlink,
        isActive: pathname === navlink.href,
    }))

    const closeMenu = () => setIsMenuOpen(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 12)
        }

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMenuOpen(false)
            }
        }

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false)
            }
        }

        const handlePopState = () => {
            setIsMenuOpen(false)
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        window.addEventListener("resize", handleResize)
        window.addEventListener("keydown", handleKeyDown)
        window.addEventListener("popstate", handlePopState)

        return () => {
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("resize", handleResize)
            window.removeEventListener("keydown", handleKeyDown)
            window.removeEventListener("popstate", handlePopState)
        }
    }, [])

    return (
        <>
            {/* Viewport-wide backdrop outside <header> so backdrop-blur-md doesn't trap fixed positioning */}
            {isMenuOpen && (
                <div
                    onClick={closeMenu}
                    aria-hidden="true"
                    className="fixed inset-0 z-40 bg-zintra-ink/20 backdrop-blur-[1px] lg:hidden"
                />
            )}

            <header
                className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${isScrolled || isMenuOpen
                    ? "bg-zintra-primary-on/95 backdrop-blur-md border-zintra-ink/10 shadow-xs"
                    : "bg-zintra-primary-on/85 backdrop-blur-md border-zintra-ink/5"
                    } text-zintra-ink`}
            >
                {/* Primary Bar */}
                <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 flex justify-between items-center py-zintra-5 lg:py-zintra-6">
                    {/* Brand Logo */}
                    <Link
                        href="/"
                        onClick={closeMenu}
                        className="shrink-0 flex items-center"
                    >
                        <Image
                            src="/images/nav-img.png"
                            alt="Zintra Logo"
                            width={100}
                            height={36}
                            className="w-22 sm:w-25 h-auto"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation (Small Laptop lg+ & Large Laptop xl+) */}
                    <div className="hidden lg:flex items-center gap-zintra-8 xl:gap-zintra-11">
                        <nav
                            aria-label="Main navigation"
                            className="flex items-center gap-zintra-7 xl:gap-zintra-10"
                        >
                            {links.map((navlink) => (
                                <Link
                                    key={navlink.link}
                                    href={navlink.href}
                                    className="relative flex flex-col items-center whitespace-nowrap transition-colors"
                                >
                                    <span
                                        className={
                                            navlink.isActive
                                                ? "font-semibold text-zintra-ink"
                                                : "text-zintra-ink-tint hover:text-zintra-ink"
                                        }
                                    >
                                        {navlink.link}
                                    </span>
                                    {navlink.isActive && (
                                        <span className="absolute -bottom-3.5 w-2 h-2 rounded-full bg-zintra-secondary" />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        <div className="shrink-0">
                            <Button
                                href="/contact"
                                iconRight="/images/nav-arrow.svg"
                                type="ctaSecondary"
                                size="iconOnly"
                            >
                                Book a call
                            </Button>
                        </div>
                    </div>

                    {/* Tablet & Mobile Controls (< 1024px) */}
                    <div className="flex items-center gap-zintra-4 lg:hidden">
                        <div className="hidden md:block shrink-0">
                            <Button
                                href="/contact"
                                iconRight="/images/nav-arrow.svg"
                                type="ctaSecondary"
                                size="iconOnly"
                            >
                                Book a call
                            </Button>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-navigation"
                            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                            className="inline-flex items-center justify-center w-10 h-10 rounded-zintra-4 border border-zintra-ink/10 text-zintra-ink hover:bg-zintra-surface-tint transition-colors"
                        >
                            {isMenuOpen ? (
                                <X className="w-5 h-5" aria-hidden="true" />
                            ) : (
                                <Menu className="w-5 h-5" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Collapsible Drawer for Tablet & Mobile (< 1024px) */}
                {isMenuOpen && (
                    <div
                        id="mobile-navigation"
                        className="lg:hidden bg-zintra-primary-on border-t border-zintra-ink/10 px-zintra-5 sm:px-zintra-7 py-zintra-6 shadow-lg"
                    >
                        <nav
                            aria-label="Mobile navigation"
                            className="max-w-6xl mx-auto flex flex-col gap-zintra-2"
                        >
                            {links.map((navlink) => (
                                <Link
                                    key={navlink.link}
                                    href={navlink.href}
                                    onClick={closeMenu}
                                    className={`flex items-center justify-between px-zintra-4 py-zintra-3 rounded-zintra-4 transition-colors ${navlink.isActive
                                        ? "bg-zintra-primary-tint/70 font-semibold text-zintra-ink"
                                        : "text-zintra-ink-tint hover:bg-zintra-surface-tint hover:text-zintra-ink"
                                        }`}
                                >
                                    <span>{navlink.link}</span>
                                    {navlink.isActive && (
                                        <span className="w-2 h-2 rounded-full bg-zintra-secondary" />
                                    )}
                                </Link>
                            ))}

                            <div className="md:hidden pt-zintra-4 mt-zintra-2 border-t border-zintra-ink/10">
                                <Button
                                    href="/contact"
                                    onClick={closeMenu}
                                    iconRight="/images/nav-arrow.svg"
                                    type={pathname === "/contact" ? "ctaPrimary" : "ctaSecondary"}
                                    size="iconOnly"
                                >
                                    Book a call
                                </Button>
                            </div>
                        </nav>
                    </div>
                )}
            </header>
        </>
    )
}

export default Header