import ScrollyCanvas from "./ScrollyCanvas";
import HeroOverlay from "./HeroOverlay";

export default function Hero() {
  return (
    <section className="relative w-full">
      <ScrollyCanvas />
      <HeroOverlay />
    </section>
  );
}
