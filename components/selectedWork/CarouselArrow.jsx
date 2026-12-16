import { ChevronLeft } from "lucide-react"

const CarouselArrow = ({ direction, onClick, disabled }) => {
    const isLeft = direction === "left"

    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={isLeft ? "Previous project" : "Next project"}
            className={`absolute top-[45%] -translate-y-1/2 z-30 bg-zintra-secondary/95 text-zintra-ink w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-0 disabled:pointer-events-none ${isLeft ? "left-2 sm:-left-5" : "right-2 sm:-right-5"
                }`}
        >
            <ChevronLeft className={`w-5 h-5 sm:w-6 sm:h-6 ${isLeft ? "" : "rotate-180"}`} />
        </button>
    )
}

export default CarouselArrow