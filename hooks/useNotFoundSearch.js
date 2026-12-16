'use client'

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { searchableRoutes } from "@/constants/notFoundData"

export const useNotFoundSearch = () => {
    const router = useRouter()
    const [query, setQuery] = useState("")
    const [isFocused, setIsFocused] = useState(false)

    const trimmedQuery = query.trim().toLowerCase()

    const results = useMemo(() => {
        if (!trimmedQuery) return []

        return searchableRoutes.filter((item) => {
            const inTitle = item.title.toLowerCase().includes(trimmedQuery)
            const inDescription = item.description.toLowerCase().includes(trimmedQuery)
            const inKeywords = item.keywords.some((kw) => kw.includes(trimmedQuery))
            return inTitle || inDescription || inKeywords
        })
    }, [trimmedQuery])

    const handleSearchSubmit = (e) => {
        e.preventDefault()
        if (!trimmedQuery) return

        if (results.length > 0) {
            router.push(results[0].href)
        } else {
            router.push("/services")
        }
    }

    const clearSearch = () => {
        setQuery("")
    }

    return {
        query,
        setQuery,
        trimmedQuery,
        results,
        isFocused,
        setIsFocused,
        handleSearchSubmit,
        clearSearch,
    }
}