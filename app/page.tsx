import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeatureSection from "@/components/FeatureSection";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import TechnicalSection from "@/components/TechnicalSection";

import Contact from "@/components/Contact";
import CursorFollower from "@/components/CursorFollower";

export default function Home() {
  return (
    <main className="bg-white min-h-screen selection:bg-gray-900 selection:text-white">
      <CursorFollower />
      <Navbar />
      <About />
      <Hero />

      <FeatureSection />
      <Experience />
      <Projects />
      <TechnicalSection />

      <Contact />
    </main>
  );
}
