


'use client'

import { useState, useMemo } from "react"
import { callDayOptions } from "@/constants/contactData"
import { STORAGE_KEY } from "./useThankYouSummary"
import {useRouter} from "next/navigation"

const initialFormState = {
    services: ["Product design"],
    startingFrom: "New project",
    budget: "Under $5k",
    timeline: "1 - 3 months",
    fullName: "",
    workEmail: "",
    company: "",
    website: "",
    message: "",
    callDay: "tue-24",
    callTime: "11:30",
}

export const useContactForm = (defaultTab = "enquiry") => {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState(defaultTab)
    const [formData, setFormData] = useState(initialFormState)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submittedMode, setSubmittedMode] = useState(null)

    const selectedDay = useMemo(
        () =>
            callDayOptions.find((item) => item.id === formData.callDay) ??
            callDayOptions[1],
        [formData.callDay]
    )

    const toggleService = (service) => {
        setFormData((prev) => {
            if (service === "Not sure yet") {
                return {
                    ...prev,
                    services: prev.services.includes("Not sure yet")
                        ? []
                        : ["Not sure yet"],
                }
            }

            const withoutUnsure = prev.services.filter(
                (item) => item !== "Not sure yet"
            )
            const exists = withoutUnsure.includes(service)

            return {
                ...prev,
                services: exists
                    ? withoutUnsure.filter((item) => item !== service)
                    : [...withoutUnsure, service],
            }
        })
    }

    const selectOption = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))

        if (errors[name]) {
            setErrors((prev) => {
                const updated = { ...prev }
                delete updated[name]
                return updated
            })
        }
    }

    const validate = () => {
        const nextErrors = {}

        if (!formData.fullName.trim()) {
            nextErrors.fullName = "Please enter your name"
        }

        if (!formData.workEmail.trim()) {
            nextErrors.workEmail = "Please enter your work email"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
            nextErrors.workEmail = "Please enter a valid email address"
        }

        if (activeTab === "enquiry" && !formData.message.trim()) {
            nextErrors.message = "Tell us a little about what you'd like to move"
        }

        setErrors(nextErrors)
        return Object.keys(nextErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return

        setIsSubmitting(true)
        await new Promise((resolve) => setTimeout(resolve, 500))
        setIsSubmitting(false)

        if (activeTab === "enquiry") {
            const refNumber = Math.floor(1000 + Math.random() * 9000)
            window.sessionStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    reference: `ZS-${refNumber}`,
                    status: "Received",
                    services: formData.services,
                    startingFrom: formData.startingFrom,
                    budget: formData.budget,
                    timeline: formData.timeline,
                    name: formData.fullName,
                    email: formData.workEmail,
                })
            )
            router.push("/thank-you")
            return
        }

        setSubmittedMode("call")
    }

    const resetSubmission = () => {
        setSubmittedMode(null)
        setErrors({})
        setFormData(initialFormState)
    }

    return {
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
    }
}