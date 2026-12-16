import Link from "next/link"
import { contactSocials } from "@/constants/contactData"

const SocialGlyph = ({ id }) => {
    switch (id) {
        case "linkedin":
            return <span className="text-caption font-extrabold leading-none">in</span>
        case "instagram":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
            )
        case "twitter":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            )
        case "tiktok":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
                </svg>
            )
        default:
            return null
    }
}

const ContactExtras = () => {
    return (
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col items-start">
            {/* Reassurance Card */}
            <div className="w-full bg-zintra-primary-tint rounded-zintra-6 p-zintra-6">
                <h2 className="text-h5 font-bold text-zintra-ink">
                    Not sure what you need yet?
                </h2>
                <p className="text-body-sm text-zintra-ink-tint mt-zintra-2">
                    That&apos;s fine. Bring the challenge, even if the brief is still taking shape. We&apos;ll help identify the expertise and scope that make sense.
                </p>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-zintra-4 mt-zintra-7">
                <span className="text-body-sm font-medium text-zintra-ink-muted">
                    Follow
                </span>
                <div className="flex items-center gap-zintra-2.5">
                    {contactSocials.map((social) => (
                        <Link
                            key={social.id}
                            href={social.href}
                            aria-label={social.label}
                            className="w-9 h-9 rounded-zintra-3 border border-zintra-border bg-zintra-primary-on text-zintra-ink hover:border-zintra-primary hover:text-zintra-primary flex items-center justify-center transition-colors"
                        >
                            <SocialGlyph id={social.id} />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ContactExtras