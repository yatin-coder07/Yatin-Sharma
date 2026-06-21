"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { config } from "@/lib/config";

const LetterAnimate = ({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) => {
  const letters = text.split("");
  const [yValue, setYValue] = useState("12vh");

  useEffect(() => {
    setYValue(window.innerWidth < 760 ? "5vh" : "12vh");
  }, []);

  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: yValue, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.2,
            delay: delay + i * 0.075,
            ease: [0, 0, 0.05, 0.95],
          }}
          className={`inline-block ${letter === "," ? "ml-[10px]" : ""}`}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
};

export default function About() {
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1, 0]
  );

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative h-[100svh] w-full flex flex-col justify-center items-center overflow-hidden bg-black"
    >
      {/* Text Layer */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center"
      >
        <div className="mb-8">
          <div className="text-[5.5rem] sm:text-[8rem] md:text-[14rem] lg:text-[14rem] xl:text-[14rem] leading-[0.9em] font-sans font-bold uppercase tracking-tighter flex justify-center text-stone-300">
            <LetterAnimate text="YATIN," delay={0.2} />
          </div>

          <div className="text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[5rem] font-script-one font-normal flex justify-center -mt-[0.35em] md:-mt-[0.45em] md:mr-[-20rem] lg:mr-[-36rem] text-gray-900">
            <LetterAnimate text="Sharma" delay={0.45} />
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-5rem] md:bottom-[-3.5rem] text-center uppercase text-[#cccccc] text-[0.75rem] md:text-[0.94rem] leading-[1.3em] tracking-[0.25em]">
          <LetterAnimate
            text="FULL STACK AI ENGINEER /"
            delay={0.75}
            className="block"
          />
          <LetterAnimate
            text="CREATIVE DEVELOPER"
            delay={0.75}
            className="block"
          />
        </div>
      </motion.div>

      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        style={{ y: bgY }}
        transition={{ duration: 2.2, ease: [0.9, 0.1, 0.1, 0.9] }}
        className="absolute inset-0 z-0 h-[120%]"
      >
        <Image
          src="/me.png"
          alt={`${config.personal.name} About`}
          fill
          className="object-cover object-center opacity-80"
          priority
        />
      </motion.div>

      {/* Bottom About Text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 1.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pointer-events-auto"
      >
        <a
          href="#contact"
          className="px-7 py-3 text-white rounded-full font-medium text-center"
        >
          Contact Me
        </a>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent" />
        <span className="text-[10px] tracking-widest uppercase text-gray-400 rotate-90 origin-left ml-1 mt-4">
          Scroll
        </span>
      </div>
    </section>
  );
}