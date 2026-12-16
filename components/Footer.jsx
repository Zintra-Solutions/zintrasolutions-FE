import Image from "next/image"
import Link from "next/link"

const Footer = () => {
    const companyLinks = [
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "About", href: "/about" },
        { label: "Insights", href: "/insights" },
    ]

    const socialLinks = [
        { label: "LinkedIn", href: "#" },
        { label: "X/Twitter", href: "#" },
        { label: "Instagram", href: "#" },
    ]

    return (
        <footer className="bg-zintra-ink text-zintra-primary-on pt-zintra-10 sm:pt-zintra-12 lg:pt-zintra-13 pb-zintra-7 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="flex flex-col lg:flex-row justify-between gap-zintra-10">
                    {/* Brand Info */}
                    <div className="max-w-xs">
                        <Link href="/" className="inline-block">
                            <Image
                                src="/images/footer-logo.png"
                                alt="Zintra Solutions"
                                width={140}
                                height={50}
                            />
                        </Link>
                        <p className="text-body-sm sm:text-body-base text-zintra-primary-on/70 mt-zintra-5">
                            A tech solutions company for teams that measure design in outcomes.
                        </p>
                    </div>

                    {/* Link Columns */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-zintra-8 sm:gap-x-zintra-11 lg:gap-x-zintra-13 gap-y-zintra-8">
                        <nav aria-label="Company links">
                            <p className="text-label-base text-zintra-primary-on/50 uppercase">
                                Company
                            </p>
                            <ul className="flex flex-col gap-zintra-4 sm:gap-zintra-5 mt-zintra-5 sm:mt-zintra-6">
                                {companyLinks.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="text-zintra-primary-on hover:text-zintra-primary-on/70 transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <nav aria-label="Social links">
                            <p className="text-label-base text-zintra-primary-on/50 uppercase">
                                Social
                            </p>
                            <ul className="flex flex-col gap-zintra-4 sm:gap-zintra-5 mt-zintra-5 sm:mt-zintra-6">
                                {socialLinks.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="text-zintra-primary-on hover:text-zintra-primary-on/70 transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="col-span-2 sm:col-span-1">
                            <p className="text-label-base text-zintra-primary-on/50 uppercase">
                                Contact
                            </p>
                            <p className="mt-zintra-5 sm:mt-zintra-6">
                                <a
                                    href="mailto:admin@zintrasolutions.com"
                                    className="text-zintra-primary-on hover:text-zintra-primary-on/70 break-all transition-colors"
                                >
                                    admin@zintrasolutions.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-zintra-10 sm:mt-zintra-11 pt-zintra-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-zintra-4 text-body-sm text-zintra-primary-on/60">
                    <p>&copy; 2026 Zintra Solutions Ltd. All rights reserved.</p>
                    <div className="flex gap-zintra-7">
                        <Link
                            href="#"
                            className="text-zintra-primary-on hover:text-zintra-primary-on/70 text-caption transition-colors"
                        >
                            Privacy
                        </Link>
                        <Link
                            href="#"
                            className="text-zintra-primary-on hover:text-zintra-primary-on/70 text-caption transition-colors"
                        >
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer