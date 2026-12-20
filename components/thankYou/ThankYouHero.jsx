'use client'

import { Check, Mail } from "lucide-react"
import { useThankYouSummary } from "@/hooks/useThankYouSummary"
import Button from "../ui/Button"

const ThankYouHero = () => {
    const { summary } = useThankYouSummary()

    const summaryRows = [
        { label: "Starting from", value: summary.startingFrom },
        { label: "Budget", value: summary.budget },
        { label: "Timeline", value: summary.timeline },
        {
            label: "Reply to",
            value: `${summary.name} · ${summary.email}`,
        },
    ]

    return (
        <section className="relative overflow-hidden bg-zintra-primary-on">
            {/* Subtle Concentric Background Rings */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
                <div className="w-85 h-85 sm:w-140 sm:h-140 lg:w-190 lg:h-190 rounded-full border border-zintra-primary/8" />
                <div className="absolute w-125 h-125 sm:w-195 sm:h-195 lg:w-260 lg:h-260 rounded-full border border-zintra-primary/6" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-10 sm:py-zintra-11 lg:py-zintra-11">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-zintra-10 lg:gap-x-zintra-12 gap-y-zintra-7 items-center">
                    {/* Top-Left Block: Badge, Checkmark, Headline, Copy & Email Pill */}
                    <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 flex flex-col items-start">
                        <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                            Enquiry received
                        </span>

                        {/* Lime Checkmark with Celebratory Accents */}
                        <div className="relative inline-flex items-center justify-center mt-zintra-6 sm:mt-zintra-7">
                            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-zintra-success text-zintra-ink flex items-center justify-center shadow-xs">
                                <Check className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute -top-1.5 -right-3 w-1.5 h-1.5 rounded-full bg-zintra-primary-muted -rotate-35"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute top-4 -right-6 w-4 h-1 rounded-full bg-zintra-primary -rotate-12"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute top-10 -right-4 w-1.5 h-1.5 rounded-full bg-zintra-primary rotate-18"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-1 -right-2.5 w-3 h-1 rounded-full bg-zintra-primary-muted rotate-45"
                            />
                        </div>

                        <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink mt-zintra-5 sm:mt-zintra-6">
                            Thank you.
                            <span className="block text-zintra-primary">
                                We are on it.
                            </span>
                        </h1>

                        <p className="text-body-sm sm:text-body-base text-zintra-ink-tint max-w-md mt-zintra-4 sm:mt-zintra-5">
                            Your enquiry is safely with us. A person on our team will read it properly and reply within{" "}
                            <strong className="font-bold text-zintra-ink">
                                two working days
                            </strong>{" "}
                            with next steps.
                        </p>

                        {/* Email Confirmation Pill */}
                        <div className="w-full max-w-md bg-zintra-primary-tint rounded-zintra-5 px-zintra-5 py-zintra-4 flex items-center gap-zintra-3 mt-zintra-6">
                            <Mail
                                className="w-4 h-4 text-zintra-primary shrink-0"
                                aria-hidden="true"
                            />
                            <p className="text-body-sm text-zintra-ink-tint">
                                A confirmation is on its way to{" "}
                                <strong className="font-bold text-zintra-ink break-all">
                                    {summary.email}
                                </strong>
                            </p>
                        </div>
                    </div>

                    {/* Right Column (2nd on Mobile): Tilted Enquiry Receipt Card */}
                    <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 w-full flex justify-center lg:justify-end">
                        <div className="w-full max-w-lg bg-zintra-primary-on rounded-zintra-6 shadow-lg p-zintra-6 sm:p-zintra-8 rotate-[1.75deg] hover:rotate-0 transition-transform duration-300">
                            {/* Receipt Header */}
                            <div className="flex items-start justify-between gap-4 pb-zintra-8 ">
                                <div>
                                    <p className="text-[11px] uppercase tracking-wider font-semibold text-zintra-ink-muted">
                                        Your enquiry
                                    </p>
                                    <p className="text-caption text-zintra-ink-muted mt-1">
                                        Reference
                                    </p>
                                    <p className="font-display text-h3 font-extrabold text-zintra-ink mt-0.5">
                                        {summary.reference}
                                    </p>
                                </div>

                                <span className="inline-flex items-center gap-1.5 px-zintra-3 py-1 rounded-full bg-zintra-primary-tint text-zintra-primary text-caption font-semibold shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-zintra-primary" />
                                    {summary.status}
                                </span>
                            </div>

                            {/* Services Row */}
                            <div className="divide-y divide-zintra-border/60 text-body-sm ">
                                <div className="py-zintra-4 flex items-center justify-between gap-4">
                                    <span className="text-zintra-ink-muted shrink-0">
                                        Services
                                    </span>
                                    <div className="flex flex-wrap justify-end gap-1.5">
                                        {summary.services.map((service) => (
                                            <span
                                                key={service}
                                                className="px-zintra-3 py-1 rounded-full bg-zintra-primary-tint text-zintra-ink text-caption font-medium"
                                            >
                                                {service}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Key-Value Rows */}
                                {summaryRows.map((row) => (
                                    <div
                                        key={row.label}
                                        className="py-zintra-6 flex items-center justify-between gap-4"
                                    >
                                        <span className="text-zintra-ink-muted shrink-0">
                                            {row.label}
                                        </span>
                                        <span className="font-bold text-zintra-ink text-right break-all sm:break-normal">
                                            {row.value}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom Reply Note */}
                            <div className="bg-zintra-secondary-tint rounded-zintra-5 p-zintra-4 mt-zintra-4 text-caption text-zintra-ink-tint">
                                Need to change something? Just reply to your confirmation email. It comes straight to us.
                            </div>
                        </div>
                    </div>

                    {/* Bottom-Left Block (3rd on Mobile): CTA Buttons */}
                    <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-zintra-4">
                        <Button
                            href="/"
                            iconRight="/images/nav-arrow.svg"
                            type="ctaPrimary"
                            size="iconOnly"
                            className="justify-between sm:justify-center"
                        >
                            Back to home
                        </Button>

                        <Button
                            href="/work"
                            iconRight="/images/nav-arrow.svg"
                            type="ctaSecondary"
                            size="iconOnly"
                            className="bg-zintra-secondary-tint/50 justify-between sm:justify-center"
                        >
                            Explore our works
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ThankYouHero