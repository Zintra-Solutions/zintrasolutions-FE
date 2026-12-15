import HeroSlider from "./hero/HeroSlider";
import HeroContent from "./hero/HeroContent";
import HeroVisual from "./hero/HeroVisual";

const Hero = () => {
    return (
        <section className="mt-zintra-11 overflow-x-clip">
            <HeroContent />
            <HeroVisual />
            <HeroSlider />
        </section>
    );
};

export default Hero;