import Button from "./ui/Button"

const FinalCTA = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-ink">
            <div className="max-w-3xl mx-auto px-zintra-5 sm:px-zintra-7 flex flex-col items-center text-center">
                <h2 className="text-h2 sm:text-h1 lg:text-display-2 font-bold tracking-tight text-zintra-primary-on text-balance">
                    Have something <br className="hidden sm:inline" /> worth building?
                </h2>
                <p className="text-body-sm sm:text-body-base text-zintra-primary-on/70 max-w-md sm:max-w-none mt-zintra-5 sm:mt-zintra-6">
                    Tell us where the numbers should move. We&apos;ll reply{" "}
                    <br className="hidden sm:inline" /> within two working days.
                </p>
                <div className="mt-zintra-7 sm:mt-zintra-9">
                    <Button
                        href="/contact"
                        iconRight="/images/nav-arrow.svg"
                        type="ctaSecondary"
                        size="iconOnly"
                        className="bg-zintra-card text-zintra-ink"
                    >
                        Start a conversation
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default FinalCTA