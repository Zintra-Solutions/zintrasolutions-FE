const HeroSlider = () => {
    const slider = [
        { id: 1, text: "Novara health" },
        { id: 2, text: "Catway" },
        { id: 3, text: "Freda" },
        { id: 4, text: "Beaconpay" },
        { id: 5, text: "Aura Wellness" },
        { id: 6, text: "505 Arctic" },
    ];

    return (
        <div
            aria-label="Featured clients"
            className="w-full overflow-hidden bg-zintra-primary-on border-y border-zintra-ink/5 mt-zintra-6 sm:mt-0"
        >
            <div className="flex w-max carousel hover:[animation-play-state:paused]">
                {/* Primary Track */}
                <div className="flex shrink-0 items-center gap-12 sm:gap-20 lg:gap-32 py-zintra-5 sm:py-zintra-8 lg:py-zintra-10 pr-12 sm:pr-20 lg:pr-32 font-display font-semibold text-[#9BA3B2] text-body-base sm:text-h4 lg:text-h3">
                    {slider.map((item) => (
                        <p key={item.id}>{item.text}</p>
                    ))}
                </div>

                {/* Seamless Clone (Hidden from Screen Readers) */}
                <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-12 sm:gap-20 lg:gap-32 py-zintra-5 sm:py-zintra-8 lg:py-zintra-10 pr-12 sm:pr-20 lg:pr-32 font-display font-semibold text-[#9BA3B2] text-body-base sm:text-h4 lg:text-h3"
                >
                    {slider.map((item) => (
                        <p key={`clone-${item.id}`}>{item.text}</p>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroSlider;