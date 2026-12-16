


import ServiceProjectCard from "../services/ServiceProjectCard"

const WorkGrid = ({ projects, onResetFilter }) => {
    if (projects.length === 0) {
        return (
            <div className="bg-zintra-primary-on border border-zintra-border rounded-zintra-6 p-zintra-10 text-center">
                <p className="text-h5 font-semibold text-zintra-ink">
                    No projects found in this category yet.
                </p>
                <p className="text-body-sm text-zintra-ink-muted mt-zintra-2">
                    Explore our full body of work across all disciplines.
                </p>
                <button
                    type="button"
                    onClick={onResetFilter}
                    className="mt-zintra-6 inline-flex items-center justify-center px-zintra-6 py-zintra-3 rounded-full bg-zintra-ink text-zintra-ink-on text-body-sm font-semibold hover:bg-zintra-ink-hover transition-colors"
                >
                    View all work
                </button>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-zintra-7 sm:gap-x-zintra-9 gap-y-zintra-9 sm:gap-y-zintra-11">
            {projects.map((project) => (
                <ServiceProjectCard key={project.id} project={project} />
            ))}
        </div>
    )
}

export default WorkGrid