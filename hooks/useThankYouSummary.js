'use client'

import { useState, useEffect } from "react"
import { defaultEnquirySummary } from "@/constants/thankYouData"

export const STORAGE_KEY = "zintra_last_enquiry"

export const useThankYouSummary = () => {
    const [summary, setSummary] = useState(defaultEnquirySummary)

    useEffect(() => {
        let cancelled = false

        try {
            const raw = window.sessionStorage.getItem(STORAGE_KEY)
            if (!raw) return

            const saved = JSON.parse(raw)
            const nextSummary = {
                ...defaultEnquirySummary,
                ...saved,
                services:
                    Array.isArray(saved.services) && saved.services.length > 0
                        ? saved.services
                        : defaultEnquirySummary.services,
            }

            queueMicrotask(() => {
                if (!cancelled) setSummary(nextSummary)
            })
        } catch {
            // Keep default summary if sessionStorage is unavailable
        }

        return () => {
            cancelled = true
        }
    }, [])

    return { summary }
}