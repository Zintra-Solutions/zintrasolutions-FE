


const WorkFilterBar = ({
    categories,
    activeCategory,
    categoryCounts,
    totalFiltered,
    onSelectCategory,
}) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-4 mb-zintra-8 sm:mb-zintra-10">
            {/* Category Filter Pills */}
            <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap items-center gap-zintra-3"
            >
                {categories.map((category) => {
                    const isActive = activeCategory === category
                    const count = categoryCounts[category] ?? 0

                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onSelectCategory(category)}
                            className={`inline-flex items-center gap-zintra-3 px-zintra-5 py-zintra-3 rounded-full text-body-sm font-medium transition-all duration-200 ${isActive
                                    ? "bg-zintra-ink text-zintra-ink-on shadow-xs"
                                    : "bg-zintra-primary-on text-zintra-ink-tint border border-zintra-border hover:border-zintra-ink/30 hover:text-zintra-ink"
                                }`}
                        >
                            <span>{category}</span>
                            {isActive && (
                                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-zintra-secondary text-zintra-secondary-on text-caption font-bold">
                                    {count}
                                </span>
                            )}
                        </button>
                    )
                })}
            </div>

            {/* Project Count */}
            <p className="text-body-sm text-zintra-ink-muted shrink-0">
                {totalFiltered} {totalFiltered === 1 ? "project" : "projects"}
            </p>
        </div>
    )
}

export default WorkFilterBar