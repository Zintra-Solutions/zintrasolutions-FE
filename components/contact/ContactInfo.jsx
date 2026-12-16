


import Link from "next/link"
import { Mail, Clock, Video, Globe } from "lucide-react"
import { contactChannels, contactSocials } from "@/constants/contactData"

const channelIcons = {
    mail: Mail,
    clock: Clock,
    video: Video,
}

const channelTones = {
    secondary: "bg-zintra-secondary-tint text-zintra-secondary-hover",
    primary: "bg-zintra-primary-tint text-zintra-primary",
    success: "bg-zintra-success-tint text-zintra-success-hover",
}

const ContactInfo = ({ onSwitchToCall }) => {
    return (
        <div className="lg:col-span-5 flex flex-col items-start">
            <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-5">
                Contact us
            </span>

            <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink mt-zintra-6 sm:mt-zintra-7">
                Let&apos;s talk about{" "}
                <span className="text-zintra-primary">what should move.</span>
            </h1>

            <p className="text-body-sm sm:text-body-base text-zintra-ink-tint mt-zintra-5">
                Tell us a little about your project and where you&apos;d like the numbers to go. A few quick answers help us bring the right people to the first conversation.
            </p>

            {/* Contact Channels */}
            <div className="w-full space-y-zintra-5 mt-zintra-8">
                {contactChannels.map((channel) => {
                    const Icon = channelIcons[channel.icon] ?? Mail
                    const toneClass = channelTones[channel.tone] ?? channelTones.primary

                    return (
                        <div key={channel.id} className="flex items-center gap-zintra-4">
                            <span
                                className={`w-11 h-11 rounded-zintra-4 flex items-center justify-center shrink-0 ${toneClass}`}
                            >
                                <Icon className="w-5 h-5" aria-hidden="true" />
                            </span>

                            <div>
                                <p className="text-[11px] uppercase tracking-wider font-semibold text-zintra-ink-muted">
                                    {channel.label}
                                </p>
                                {channel.href ? (
                                    <a
                                        href={channel.href}
                                        className="text-body-sm sm:text-body-base font-semibold text-zintra-ink hover:text-zintra-primary transition-colors"
                                    >
                                        {channel.value}
                                    </a>
                                ) : channel.id === "call" && onSwitchToCall ? (
                                    <button
                                        type="button"
                                        onClick={onSwitchToCall}
                                        className="text-left text-body-sm sm:text-body-base font-semibold text-zintra-ink hover:text-zintra-primary transition-colors"
                                    >
                                        {channel.value}
                                    </button>
                                ) : (
                                    <p className="text-body-sm sm:text-body-base font-semibold text-zintra-ink">
                                        {channel.value}
                                    </p>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Reassurance Card */}
            <div className="w-full bg-zintra-primary-tint rounded-zintra-6 p-zintra-6 mt-zintra-8">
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
                <div className="flex items-center gap-zintra-2">
                    {contactSocials.map((social) => (
                        <Link
                            key={social.id}
                            href={social.href}
                            aria-label={social.label}
                            className="w-9 h-9 rounded-zintra-3 border border-zintra-border bg-zintra-primary-on text-zintra-ink hover:border-zintra-primary hover:text-zintra-primary flex items-center justify-center text-caption font-bold transition-colors"
                        >
                            {social.id === "linkedin" && "in"}
                            {social.id === "instagram" && "IG"}
                            {social.id === "twitter" && "X"}
                            {social.id === "website" && <Globe className="w-4 h-4" aria-hidden="true" />}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ContactInfo