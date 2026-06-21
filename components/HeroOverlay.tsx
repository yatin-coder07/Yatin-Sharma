"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { config } from "@/lib/config";

export default function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 0%
  const opacity0 = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.1], [0, -50]);

  // 65%
  const opacity65 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
  const y65 = useTransform(scrollYProgress, [0.55, 0.65], [50, 0]);

  // 100%
  const finalOpacity = useTransform(scrollYProgress, [0.88, 0.98], [0, 1]);
  const finalY = useTransform(scrollYProgress, [0.88, 0.98], [50, 0]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <div className="sticky top-0 w-full h-screen overflow-hidden">

        {/* 0% */}

        {/* 65% */}
        <motion.div
          style={{ opacity: opacity65, y: y65 }}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
        >
          <h2 className="font-sans font-bold uppercase tracking-tighter leading-[0.9em] text-[3rem] md:text-[5rem] text-white">
            Transforming ideas<br />into reality
          </h2>
        </motion.div>

        {/* 100% - top-left text */}
        <motion.div
          style={{ opacity: finalOpacity, y: finalY }}
          className="absolute top-10 left-6 md:left-12 flex flex-col pointer-events-auto"
        >
          <h2 className="font-sans font-bold uppercase tracking-tighter leading-[0.9em] text-[4rem] md:text-[7rem] text-white text-left max-w-3xl mt-12 md:mt-16">
            Let's build<br />the future<br />together.
          </h2>
        </motion.div>

        {/* 100% - bottom-left buttons */}
        <motion.div
          style={{ opacity: finalOpacity, y: finalY }}
          className="absolute bottom-10 left-6 md:left-12 flex flex-col sm:flex-row gap-6 pointer-events-auto"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 uppercase tracking-[0.2em] text-[0.7rem] md:text-[0.8rem] font-bold text-white/70 hover:text-white transition-colors pb-1 border-b border-white/20 hover:border-white"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="group flex items-center gap-2 uppercase tracking-[0.2em] text-[0.7rem] md:text-[0.8rem] font-bold text-white/70 hover:text-white transition-colors pb-1 border-b border-white/20 hover:border-white"
          >
            Contact Me
          </a>
        </motion.div>

      </div>
    </div>
  );
}