import Button from "../ui/Button"

const ServiceHero = () => {
  return (
    <section className="bg-zintra-primary-on">
      <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7 py-zintra-10 sm:py-zintra-11 lg:py-zintra-12">
        <span className="inline-flex items-center border border-zintra-primary/40 text-zintra-primary text-body-sm font-medium px-zintra-4 py-zintra-2 rounded-zintra-4">
          Our Services
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-zintra-6 lg:gap-zintra-10 mt-zintra-6 sm:mt-zintra-8">
          <div className="lg:flex-2">
            <h1 className="font-extrabold text-h1 sm:text-display-2 lg:text-display-1 tracking-tight text-zintra-ink">
              Clear ideas.
              <span className="block text-zintra-primary">
                Exceptional execution.
              </span>
            </h1>
          </div>

          <div className="lg:flex-1 max-w-md lg:max-w-none">
            <p className="text-body-sm sm:text-body-base text-zintra-ink-tint">
              Design, development and branding for businesses ready to take their next step. From the first idea to the final handover, we help make it real.
            </p>

            <Button
              href="/contact"
              iconRight="/images/nav-arrow.svg"
              type="ctaPrimary"
              size="iconOnly"
              className="mt-zintra-7 sm:mt-zintra-9"
            >
              Let&apos;s talk
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-3 pt-zintra-6 mt-zintra-8 border-t border-zintra-ink/10 text-body-sm text-zintra-ink-muted">
          <p>A new brand. A better website. A product worth using.</p>
          <a
            href="#expertise"
            className="font-medium text-zintra-ink hover:text-zintra-primary transition-colors w-fit"
          >
            Explore our expertise &darr;
          </a>
        </div>
      </div>
    </section>
  )
}

export default ServiceHero