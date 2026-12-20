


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

const ContactInfo = () => {
    return (
        <div className="lg:col-span-5 flex flex-col items-start">
           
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
                <div className="flex items-center gap-zintra-6">
                    {contactSocials.map((social) => {
                        const Icon = social.icon
                        return (
                            <Link
                                key={social.id}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="w-9 h-9 rounded-zintra-3 border border-zintra-border bg-zintra-primary-on text-zintra-ink hover:border-zintra-primary hover:text-zintra-primary flex items-center justify-center text-caption font-bold transition-colors"
                            >
                                <Icon className="" size={24} aria-hidden="true" />
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ContactInfo