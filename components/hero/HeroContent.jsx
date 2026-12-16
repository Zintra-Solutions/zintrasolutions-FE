import Button from "../ui/Button";

const HeroContent = () => {
    return (
        <div className="max-w-5xl mx-auto px-zintra-5 sm:px-zintra-7 flex flex-col items-center justify-center text-center">
            <h1 className="text-h1 sm:text-display-2 font-bold tracking-tight text-zintra-ink">
                We design and build digital products that{" "}
                <span className="text-zintra-primary">move the numbers</span>
            </h1>

            <p className="text-body-sm sm:text-body-base text-zintra-ink-tint max-w-xl mt-zintra-4 sm:mt-zintra-7">
                Strategy, design and technology for ambitious businesses that need digital products built to perform — from first idea to measurable growth.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-zintra-4 mt-zintra-6 sm:mt-zintra-9">
                <Button
                    href="/contact"
                    iconRight="/images/nav-arrow.svg"
                    type="ctaPrimary"
                    size="iconOnly"
                >
                    Book a call
                </Button>
            </div>
        </div>
    );
};

export default HeroContent;