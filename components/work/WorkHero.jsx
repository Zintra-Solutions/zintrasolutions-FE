const WorkHero = () => {
    return (
        <section className="bg-zintra-primary-on">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-10 sm:py-zintra-11 lg:py-zintra-12">
                <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
                    Our work
                </span>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-6 lg:gap-zintra-10 mt-zintra-6 sm:mt-zintra-8">
                    <div className="lg:flex-2">
                        <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink">
                            Built with purpose.
                            <span className="block text-zintra-primary">
                                Made to make a mark.
                            </span>
                        </h1>
                    </div>

                    <div className="lg:flex-1 max-w-md lg:max-w-none">
                        <p className="text-body-sm sm:text-body-base text-zintra-ink-tint mb-zintra-6">
                            A look at the brands, websites and digital products we help bring to life. Thoughtful design. Considered technology.
                        </p>

                        {/* <div className="w-full h-px bg-zintra-ink/10 my-zintra-5" /> */}

                        <p className="text-xs font-medium text-zintra-ink-muted">
                            PRODUCT DESIGN /  DEVELOPMENT  /  BRANDING
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WorkHero