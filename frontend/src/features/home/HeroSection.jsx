import HeroBoard from "./HeroBoard";
import HeroDef from "./HeroDef";

function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap">
        <HeroDef />
        <HeroBoard />
      </div>
    </section>
  );
}

export default HeroSection;
