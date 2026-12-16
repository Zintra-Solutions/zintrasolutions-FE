

'use client'

import { projectsData, workCategories } from "@/constants/projectData"
import { useWorkFilter } from "@/hooks/useWorkFilter"
import WorkFilterBar from "./WorkFilterBar"
import WorkGrid from "./WorkGrid"

const WorkShowcase = () => {
    const {
        activeCategory,
        categoryCounts,
        filteredProjects,
        totalFiltered,
        selectCategory,
        resetFilter,
    } = useWorkFilter(projectsData, workCategories)

    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <WorkFilterBar
                    categories={workCategories}
                    activeCategory={activeCategory}
                    categoryCounts={categoryCounts}
                    totalFiltered={totalFiltered}
                    onSelectCategory={selectCategory}
                />

                <WorkGrid
                    projects={filteredProjects}
                    onResetFilter={resetFilter}
                />
            </div>
        </section>
    )
}

export default WorkShowcase