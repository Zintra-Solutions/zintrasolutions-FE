

import Image from "next/image"
import {
    callDateRangeLabel,
    callDayOptions,
    callTimeOptions,
} from "@/constants/contactData"

const BookCallForm = ({
    formData,
    selectedDay,
    errors,
    isSubmitting,
    onSelectOption,
    onInputChange,
    onSubmit,
}) => {
    return (
        <form onSubmit={onSubmit} noValidate className="space-y-zintra-7">
            {/* 01: Pick a day */}
            <div>
                <div className="flex items-center justify-between gap-2 mb-zintra-4">
                    <p className="text-body-sm font-bold text-zintra-ink">
                        <span className="text-zintra-primary mr-1.5">01</span>
                        Pick a day
                    </p>
                    <span className="text-caption text-zintra-ink-muted">
                        {callDateRangeLabel}
                    </span>
                </div>

                <div className="grid grid-cols-5 gap-zintra-2 sm:gap-zintra-3">
                    {callDayOptions.map((item) => {
                        const isSelected = formData.callDay === item.id

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => onSelectOption("callDay", item.id)}
                                aria-pressed={isSelected}
                                className={`flex flex-col items-center justify-center py-zintra-4 px-zintra-2 rounded-zintra-5 transition-all duration-150 ${isSelected
                                        ? "bg-zintra-primary text-zintra-primary-on shadow-xs"
                                        : "bg-zintra-surface-tint/80 border border-zintra-border/60 text-zintra-ink hover:border-zintra-primary/50"
                                    }`}
                            >
                                <span
                                    className={`text-caption font-medium ${isSelected
                                            ? "text-zintra-primary-on/85"
                                            : "text-zintra-ink-muted"
                                        }`}
                                >
                                    {item.day}
                                </span>
                                <span className="font-display text-h4 font-bold mt-1">
                                    {item.date}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* 02: Pick a time */}
            <div>
                <div className="flex items-center justify-between gap-2 mb-zintra-4">
                    <p className="text-body-sm font-bold text-zintra-ink">
                        <span className="text-zintra-primary mr-1.5">02</span>
                        Pick a time
                    </p>
                    <span className="text-caption text-zintra-ink-muted">
                        Shown in your local time
                    </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-zintra-2.5 sm:gap-zintra-3">
                    {callTimeOptions.map((time) => {
                        const isSelected = formData.callTime === time

                        return (
                            <button
                                key={time}
                                type="button"
                                onClick={() => onSelectOption("callTime", time)}
                                aria-pressed={isSelected}
                                className={`py-zintra-2.5 px-zintra-4 rounded-full text-body-sm font-medium transition-all duration-150 ${isSelected
                                        ? "bg-zintra-ink text-zintra-ink-on shadow-xs"
                                        : "bg-zintra-primary-on text-zintra-ink border border-zintra-ink/25 hover:border-zintra-ink"
                                    }`}
                            >
                                {time}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* 03: Your details */}
            <div>
                <p className="text-body-sm font-bold text-zintra-ink mb-zintra-4">
                    <span className="text-zintra-primary mr-1.5">03</span>
                    Your details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-zintra-4">
                    <div>
                        <label
                            htmlFor="callFullName"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Full name
                        </label>
                        <input
                            id="callFullName"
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
                            htmlFor="callWorkEmail"
                            className="block text-caption font-semibold text-zintra-ink mb-1.5"
                        >
                            Work email
                        </label>
                        <input
                            id="callWorkEmail"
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
                </div>

                <div className="mt-zintra-4">
                    <label
                        htmlFor="callMessage"
                        className="block text-caption font-semibold text-zintra-ink mb-1.5"
                    >
                        Where should the numbers move?
                    </label>
                    <input
                        id="callMessage"
                        name="message"
                        type="text"
                        value={formData.message}
                        onChange={onInputChange}
                        placeholder="e.g. Redesigning our onboarding to lift activation"
                        className="w-full px-zintra-4 py-zintra-3 rounded-zintra-4 border border-zintra-ink/25 bg-zintra-primary-on text-body-sm text-zintra-ink placeholder:text-zintra-ink-muted/60 focus:outline-none focus:border-zintra-primary"
                    />
                </div>
            </div>

            {/* Bottom Call Summary Banner */}
            <div className="bg-zintra-success-tint rounded-zintra-5 p-zintra-4 sm:p-zintra-5 flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-4">
                <div>
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-zintra-ink-muted">
                        Selected slot
                    </p>
                    <p className="text-body-base font-bold text-zintra-ink mt-0.5">
                        {selectedDay.fullLabel} &middot; {formData.callTime} &middot; 30 min
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center justify-between sm:justify-center gap-zintra-3 bg-zintra-ink text-zintra-ink-on hover:bg-zintra-ink-hover text-caption font-semibold pl-zintra-5 pr-1.5 py-1.5 rounded-full transition-colors disabled:opacity-50 shrink-0"
                >
                    <span>{isSubmitting ? "Booking..." : "Join call"}</span>
                    <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-zintra-secondary flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                        <Image src="/images/nav-arrow.svg" alt="" width={10} height={10} />
                    </span>
                </button>
            </div>
        </form>
    )
}

export default BookCallForm