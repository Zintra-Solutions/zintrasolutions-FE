'use client'

import { CheckCircle2 } from "lucide-react"
import { useContactForm } from "@/hooks/useContactForm"
import ContactHeader from "./ContactHeader"
import ContactExtras from "./ContactExtras"
import EnquiryForm from "./EnquiryForm"
import BookCallForm from "./BookCallForm"
import Button from "../ui/Button"

const ContactInteractive = () => {
    const {
        activeTab,
        setActiveTab,
        formData,
        selectedDay,
        errors,
        isSubmitting,
        submittedMode,
        toggleService,
        selectOption,
        handleInputChange,
        handleSubmit,
        resetSubmission,
    } = useContactForm("enquiry")

    return (
        <section className="relative overflow-hidden bg-zintra-primary-on py-zintra-10 sm:py-zintra-11 lg:py-zintra-12">
            {/* Subtle Concentric Background Rings */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 lg:left-1/4 flex items-center justify-center"
            >
                <div className="w-85 h-85 sm:w-130 sm:h-130 rounded-full border border-zintra-primary/7" />
                <div className="absolute w-120 h-120 sm:w-185 sm:h-185 rounded-full border border-zintra-primary/5" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-zintra-10 lg:gap-x-zintra-11 gap-y-zintra-8 items-start">
                    {/* 1st on Mobile, Top-Left on Desktop */}
                    <ContactHeader onSwitchToCall={() => setActiveTab("call")} />

                    {/* 2nd on Mobile, Right Column on Desktop */}
                    <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 w-full bg-zintra-primary-on rounded-zintra-7 border border-zintra-border/70 shadow-sm p-zintra-5 sm:p-zintra-8">
                        {/* Segmented Tab Toggle */}
                        <div
                            role="tablist"
                            aria-label="Contact options"
                            className="grid grid-cols-2 p-1.5 rounded-full bg-zintra-deep-tint mb-zintra-7 sm:mb-zintra-8"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "enquiry"}
                                onClick={() => setActiveTab("enquiry")}
                                className={`py-zintra-2.5 px-zintra-4 rounded-full text-body-sm font-medium transition-all ${activeTab === "enquiry"
                                    ? "bg-zintra-primary-on text-zintra-ink font-semibold shadow-xs"
                                    : "text-zintra-ink-tint hover:text-zintra-ink"
                                    }`}
                            >
                                Send an enquiry
                            </button>

                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "call"}
                                onClick={() => setActiveTab("call")}
                                className={`py-zintra-2.5 px-zintra-4 rounded-full text-body-sm font-medium transition-all ${activeTab === "call"
                                    ? "bg-zintra-primary-on text-zintra-ink font-semibold shadow-xs"
                                    : "text-zintra-ink-tint hover:text-zintra-ink"
                                    }`}
                            >
                                Book a call
                            </button>
                        </div>

                        {/* Form or Inline Confirmation */}
                        {submittedMode ? (
                            <div className="bg-zintra-surface-tint border border-zintra-border rounded-zintra-6 p-zintra-8 sm:p-zintra-10 text-center">
                                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zintra-success-tint text-zintra-success-hover mb-zintra-5">
                                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                                </span>
                                <h2 className="text-h3 font-bold text-zintra-ink">
                                    Your discovery call is booked.
                                </h2>
                                <p className="text-body-sm sm:text-body-base text-zintra-ink-tint max-w-md mx-auto mt-zintra-3">
                                    Thanks, {formData.fullName}. We&apos;ve sent a 30-minute Google Meet invite for {selectedDay.fullLabel} at {formData.callTime} to {formData.workEmail}.
                                </p>
                                <div className="mt-zintra-7">
                                    <Button
                                        type="outline"
                                        size="sm"
                                        onClick={resetSubmission}
                                    >
                                        Schedule another call
                                    </Button>
                                </div>
                            </div>
                        ) : activeTab === "enquiry" ? (
                            <EnquiryForm
                                formData={formData}
                                errors={errors}
                                isSubmitting={isSubmitting}
                                onToggleService={toggleService}
                                onSelectOption={selectOption}
                                onInputChange={handleInputChange}
                                onSubmit={handleSubmit}
                            />
                        ) : (
                            <BookCallForm
                                formData={formData}
                                selectedDay={selectedDay}
                                errors={errors}
                                isSubmitting={isSubmitting}
                                onSelectOption={selectOption}
                                onInputChange={handleInputChange}
                                onSubmit={handleSubmit}
                            />
                        )}
                    </div>

                    {/* 3rd on Mobile, Bottom-Left on Desktop */}
                    <ContactExtras />
                </div>
            </div>
        </section>
    )
}

export default ContactInteractive