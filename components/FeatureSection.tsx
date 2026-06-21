import FeatureScrollyCanvas from "./FeatureScrollyCanvas";
import FeatureOverlay from "./FeatureOverlay";

export default function FeatureSection() {
  return (
    <section className="relative w-full">
      <FeatureScrollyCanvas />
      <FeatureOverlay />
    </section>
  );
}
