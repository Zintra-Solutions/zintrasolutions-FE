

'use client'

import Image from "next/image"
import { teamData } from "@/constants/aboutData"
import { useAboutTeam } from "@/hooks/useAboutTeam"
import Button from "../ui/Button"

const toneStyles = {
    primary: "bg-zintra-primary text-white/30",
    muted: "bg-zintra-primary-muted text-white/45",
    secondary: "bg-zintra-secondary text-white/35",
    success: "bg-zintra-success text-white/35",
}

const AboutTeam = () => {
    const { members } = useAboutTeam(teamData)

    return (
        <section
            id="team"
            className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-surface"
        >
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow text-zintra-ink">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        The team
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-zintra-5 mb-zintra-8 sm:mb-zintra-10">
                    <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight text-zintra-ink">
                        The people behind the work
                    </h2>

                    <div className="shrink-0">
                        <Button
                            href="mailto:admin@zintrasolutions.com"
                            iconRight="/images/nav-arrow.svg"
                            type="ctaSecondary"
                            size="iconOnly"
                            className="bg-zintra-primary-on"
                        >
                            Work with us
                        </Button>
                    </div>
                </div>

                {/* 4x2 Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-zintra-6 gap-y-zintra-8">
                    {members.map((member) => {
                        const surfaceClass = toneStyles[member.tone] ?? toneStyles.primary

                        return (
                            <article key={member.id} className="group">
                                <div
                                    className={`relative w-full aspect-square rounded-zintra-6 overflow-hidden flex items-end justify-center ${surfaceClass}`}
                                >
                                    {member.image ? (
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    ) : (
                                        <svg
                                            viewBox="0 0 200 200"
                                            fill="currentColor"
                                            aria-hidden="true"
                                            className="w-4/5 h-4/5 translate-y-2 transition-transform duration-300 group-hover:scale-105"
                                        >
                                            <circle cx="100" cy="74" r="34" />
                                            <path d="M36 196c0-35.346 28.654-64 64-64s64 28.654 64 64H36z" />
                                        </svg>
                                    )}
                                </div>

                                <h3 className="font-bold text-body-base text-zintra-ink mt-zintra-4">
                                    {member.name}
                                </h3>
                                <p className="text-body-sm text-zintra-ink-muted mt-0.5">
                                    {member.role}
                                </p>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default AboutTeam