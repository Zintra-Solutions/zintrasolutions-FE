"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import CarouselDots from "./CarouselDot"
import CarouselArrow from "./CarouselArrow"
import CarouselCard from "./CarouselCard"

const Carousel = ({ projects }) => {
    const carouselRef = useRef(null)
    const [activeIndex, setActiveIndex] = useState(0)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const getStepSize = useCallback(() => {
        const container = carouselRef.current
        if (!container || !container.firstElementChild) return 399
        const cardWidth = container.firstElementChild.getBoundingClientRect().width
        const gap = parseFloat(window.getComputedStyle(container).columnGap || "20")
        return cardWidth + gap
    }, [])

    const updateScrollState = useCallback(() => {
        const container = carouselRef.current
        if (!container) return

        const { scrollLeft, scrollWidth, clientWidth } = container
        const maxScroll = Math.max(0, scrollWidth - clientWidth)
        const step = getStepSize()

        setCanScrollLeft(scrollLeft > 2)
        setCanScrollRight(scrollLeft < maxScroll - 2)

        if (maxScroll > 0 && scrollLeft >= maxScroll - 4) {
            setActiveIndex(projects.length - 1)
        } else {
            const index = Math.min(projects.length - 1, Math.round(scrollLeft / step))
            setActiveIndex(index)
        }
    }, [getStepSize, projects.length])

    useEffect(() => {
        updateScrollState()
        window.addEventListener("resize", updateScrollState)
        return () => window.removeEventListener("resize", updateScrollState)
    }, [updateScrollState])

    const scrollCarousel = (direction) => {
        const container = carouselRef.current
        if (!container) return
        const step = getStepSize()

        container.scrollBy({
            left: direction === "left" ? -step : step,
            behavior: "smooth",
        })
    }

    const scrollToIndex = (index) => {
        const container = carouselRef.current
        if (!container) return
        const step = getStepSize()

        container.scrollTo({
            left: index * step,
            behavior: "smooth",
        })
    }

    return (
        <div className="relative">
            <CarouselArrow
                direction="left"
                onClick={() => scrollCarousel("left")}
                disabled={!canScrollLeft}
            />

            <CarouselArrow
                direction="right"
                onClick={() => scrollCarousel("right")}
                disabled={!canScrollRight}
            />

            <div
                ref={carouselRef}
                onScroll={updateScrollState}
                className="flex items-start gap-5 h-100 sm:h-131.25 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth crollbar-none [&::-webkit-scrollbar]:hidden"
            >
                {projects.map((project, index) => (
                    <CarouselCard
                        key={`${project.name}-${index}`}
                        project={project}
                        priority={index === 0}
                    />
                ))}
            </div>

            <CarouselDots
                count={projects.length}
                activeIndex={activeIndex}
                onSelect={scrollToIndex}
            />
        </div>
    )
}

export default Carousel