

'use client'

import { useState, useMemo } from "react"

export const useWorkFilter = (projects = [], categories = ["All work"]) => {
    const [activeCategory, setActiveCategory] = useState(categories[0])

    const categoryCounts = useMemo(() => {
        return categories.reduce((acc, category) => {
            if (category === "All work") {
                acc[category] = projects.length
            } else {
                acc[category] = projects.filter((project) =>
                    project.tags?.some(
                        (tag) => tag.toLowerCase() === category.toLowerCase()
                    )
                ).length
            }
            return acc
        }, {})
    }, [projects, categories])

    const filteredProjects = useMemo(() => {
        if (activeCategory === "All work") return projects

        return projects.filter((project) =>
            project.tags?.some(
                (tag) => tag.toLowerCase() === activeCategory.toLowerCase()
            )
        )
    }, [projects, activeCategory])

    const selectCategory = (category) => {
        setActiveCategory(category)
    }

    const resetFilter = () => {
        setActiveCategory(categories[0])
    }

    return {
        activeCategory,
        categoryCounts,
        filteredProjects,
        totalFiltered: filteredProjects.length,
        selectCategory,
        resetFilter,
    }
}