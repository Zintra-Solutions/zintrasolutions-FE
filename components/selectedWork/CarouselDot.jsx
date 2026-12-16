

const CarouselDots = ({ count, activeIndex, onSelect }) => {
    return (
        <div className="flex justify-center items-center gap-2 mt-zintra-6">
            {Array.from({ length: count }).map((_, index) => (
                <button
                    key={`dot-${index}`}
                    type="button"
                    onClick={() => onSelect?.(index)}
                    aria-label={`Go to project ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index
                            ? "w-6 bg-zintra-ink"
                            : "w-2 bg-zintra-ink/30 hover:bg-zintra-ink/50"
                        }`}
                />
            ))}
        </div>
    )
}

export default CarouselDots