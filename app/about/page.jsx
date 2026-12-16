



import AboutHero from "@/components/about/AboutHero"
import HeroSlider from "@/components/hero/HeroSlider"
import AboutStory from "@/components/about/AboutStory"
import AboutPurpose from "@/components/about/AboutPurpose"
import AboutPrinciples from "@/components/about/AboutPrinciples"
import AboutTeam from "@/components/about/AboutTeam"
import FinalCTA from "@/components/FinalCTA"

export const metadata = {
    title: "About | Zintra Solutions",
    description:
        "Built by people who care about the outcome. Meet the designers, strategists, and engineers behind Zintra Solutions.",
}

const AboutPage = () => {
    return (
        <div className="min-h-screen">
            <AboutHero />
            <div className="border-y border-zintra-ink/5">
                <HeroSlider />
            </div>
            <AboutStory />
            <AboutPurpose />
            <AboutPrinciples />
            <AboutTeam />
            <FinalCTA />
        </div>
    )
}

export default AboutPage