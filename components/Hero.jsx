import HeroSlider from "./hero/HeroSlider";
import HeroContent from "./hero/HeroContent";
import HeroVisual from "./hero/HeroVisual";

const Hero = () => {
    return (
        <section className="pt-zintra-7 sm:pt-zintra-10 lg:pt-zintra-11 overflow-x-clip">
            <HeroContent />
            <HeroVisual />
            <HeroSlider />
        </section>
    );
};

export default Hero;