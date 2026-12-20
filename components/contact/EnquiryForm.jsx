


import Link from "next/link"
import {
    serviceOptions,
    startingPointOptions,
    budgetOptions,
    timelineOptions,
} from "@/constants/contactData"
import Button from "../ui/Button"

const MAX_MESSAGE_LENGTH = 280

const pillClass = (isSelected) =>
    `px-zintra-5 sm:px-zintra-6 py-zintra-3 rounded-full text-body-sm font-medium transition-all duration-150 ${isSelected
        ? "bg-zintra-ink text-zintra-ink-on shadow-xs"
        : "bg-zintra-primary-on text-zintra-ink border border-zintra-ink/25 hover:border-zintra-ink"
    }`

const EnquiryForm = ({
    formData,
    errors,
    isSubmitting,
    onToggleService,
    onSelectOption,
    onInputChange,
    onSubmit,
}) => {
    const messageLength = formData.message?.length || 0
    const isAtLimit = messageLength >= MAX_MESSAGE_LENGTH

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-zintra-7">
            {/* 01: Services (Multi-select) */}
            <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-zintra-3">
                    <p className="text-body-sm font-bold text-zintra-ink">
                        <span className="text-zintra-primary mr-1.5">01</span>
                        What can we help with?
                    </p>
                    <span className="text-caption text-zintra-ink-muted">
                        Pick all that apply
                    </span>
                </div>
                <div className="flex flex-wrap gap-zintra-3">
                    {serviceOptions.map((service) => (
                        <button
                            key={service}
                            type="button"
                            onClick={() => onToggleService(service)}
                            aria-pressed={formData.services.includes(service)}
                            className={pillClass(formData.services.includes(service))}
                        >
                            {service}
                        </button>
                    ))}
                </div>
            </div>

            {/* 02: Starting point */}
            <div>
                <p className="text-body-sm font-bold text-zintra-ink mb-zintra-3">
                    <span className="text-zintra-primary mr-1.5">02</span>
                    Where are you starting from?
                </p>
                <div className="flex flex-wrap gap-zintra-3">
                    {startingPointOptions.map((option) => (
                        <button
                            key={option}
                            type="button"
                            onClick={() => onSelectOption("startingFrom", option)}
                            aria-pressed={formData.startingFrom === option}
                            className={pillClass(formData.startingFrom === option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            {/* 03: Rough budget */}
            <div>
                <p className="text-body-sm font-bold text-zintra-ink mb-zintra-3">
                    <span className="text-zintra-primary mr-1.5">03</span>
                    Rough budget
                </p>
                <div className="flex flex-wrap gap-zintra-3">
                    {budgetOptions.map((option) => (
                        <button
                            key={option}
                            type="button"
                            onClick={() => onSelectOption("budget", option)}
                            aria-pressed={formData.budget === option}
                            className={pillClass(formData.budget === option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            {/* 04: Ideal Timeline */}
            <div>
                <p className="text-body-sm font-bold text-zintra-ink mb-zintra-3">
                    <span className="text-zintra-primary mr-1.5">04</span>
                    Ideal Timeline
                </p>
                <div className="flex flex-wrap gap-zintra-3">
                    {timelineOptions.map((option) => (
                        <button
                            key={option}
                            type="button"
                            onClick={() => onSelectOption("timeline", option)}
                            aria-pressed={formData.timeline === option}
                            className={pillClass(formData.timeline === option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            {/* 05: Tell us about you */}
            <div>
                <p className="text-body-sm font-bold text-zintra-ink mb-zintra-4">
                    <span className="text-zintra-primary mr-1.5">05</span>
                    Tell us about you
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-zintra-4">
                    <div>
                        <label
                            htmlFor="fullName"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Full name
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            value={formData.fullName}
                            onChange={onInputChange}
                            placeholder="Jordan Ade"
                            className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary"
                        />
                        {errors.fullName && (
                            <p className="text-caption text-[#d92d20] mt-1">{errors.fullName}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="workEmail"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Work email
                        </label>
                        <input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            value={formData.workEmail}
                            onChange={onInputChange}
                            placeholder="you@company.com"
                            className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary"
                        />
                        {errors.workEmail && (
                            <p className="text-caption text-[#d92d20] mt-1">{errors.workEmail}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="company"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Company
                        </label>
                        <input
                            id="company"
                            name="company"
                            type="text"
                            value={formData.company}
                            onChange={onInputChange}
                            placeholder="Company name"
                            className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="website"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Website
                        </label>
                        <input
                            id="website"
                            name="website"
                            type="url"
                            value={formData.website}
                            onChange={onInputChange}
                            placeholder="https:// (optional)"
                            className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary"
                        />
                    </div>
                </div>

                <div className="mt-zintra-4">
                    <label
                        htmlFor="message"
                        className="block text-caption font-semibold text-zintra-ink mb-1.5"
                    >
                        Where should the numbers move?
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={4}
                        maxLength={MAX_MESSAGE_LENGTH}
                        value={formData.message}
                        onChange={onInputChange}
                        placeholder="Tell us about the goal, the problem, or the metric you'd like to change."
                        className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary resize-none"
                    />
                    <div className="flex items-start justify-between gap-2 mt-1">
                        <div>
                            {errors.message && (
                                <p className="text-caption text-[#d92d20]">{errors.message}</p>
                            )}
                        </div>
                        <span
                            className={`text-caption shrink-0 ${isAtLimit
                                    ? "text-[#d92d20] font-medium"
                                    : "text-zintra-ink-muted"
                                }`}
                        >
                            {messageLength} / {MAX_MESSAGE_LENGTH}
                        </span>
                    </div>
                </div>
            </div>

            {/* Privacy + Submit */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-4 pt-zintra-2">
                <p className="text-caption text-zintra-ink-muted">
                    We only use your details to reply to this enquiry. See our{" "}
                    <Link
                        href="#"
                        className="text-zintra-primary font-medium hover:text-zintra-primary-hover text-caption"
                    >
                        Privacy policy
                    </Link>
                </p>

                <Button
                    nativeType="submit"
                    disabled={isSubmitting}
                    iconRight="/images/nav-arrow.svg"
                    type="ctaPrimary"
                    size="iconOnly"
                >
                    {isSubmitting ? "Sending..." : "Send enquiry"}
                </Button>
            </div>
        </form>
    )
}

export default EnquiryForm