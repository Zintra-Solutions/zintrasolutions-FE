import { Mail, Clock, Video } from "lucide-react"
import { contactChannels } from "@/constants/contactData"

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

const ContactHeader = ({ onSwitchToCall }) => {
    return (
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 flex flex-col items-start">
            <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                Contact us
            </span>

            <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink mt-zintra-6 sm:mt-zintra-7">
                Let&apos;s talk about{" "}
                <span className="text-zintra-primary">what should move.</span>
            </h1>

            <p className="text-body-sm sm:text-body-base text-zintra-ink-tint mt-zintra-5">
                Tell us a little about your project and where you&apos;d like the numbers to go. A few quick answers help us bring the right people to the first conversation.
            </p>

            {/* Contact Channels with Subtle Dividers */}
            <div className="w-full divide-y divide-zintra-border/60 mt-zintra-6 sm:mt-zintra-8">
                {contactChannels.map((channel) => {
                    const Icon = channelIcons[channel.icon] ?? Mail
                    const toneClass = channelTones[channel.tone] ?? channelTones.primary

                    return (
                        <div
                            key={channel.id}
                            className="flex items-center gap-zintra-4 py-zintra-4 sm:py-zintra-5 first:pt-0 last:pb-0"
                        >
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
                                        className="text-body-sm sm:text-body-base font-semibold text-zintra-ink hover:text-zintra-primary transition-colors break-all sm:break-normal"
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
        </div>
    )
}

export default ContactHeader