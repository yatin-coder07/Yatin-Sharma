"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const FEATURES = [
  {
    number: "01",
    title: "AI Engineer",
    tag: "LLMs / RAG / Agents",
    description:
      "I build intelligent AI systems that understand data, retrieve context, and generate useful outputs using LLMs, embeddings, vector databases, RAG pipelines, and agent-based workflows.",
  },
  {
    number: "02",
    title: "Full Stack AI Developer",
    tag: "Next.js / Python / APIs",
    description:
      "I create complete AI-powered products from frontend to backend — modern interfaces, scalable APIs, authentication, databases, dashboards, and real-time user experiences.",
  },
  {
    number: "03",
    title: "ML Engineer",
    tag: "Models / Data / Prediction",
    description:
      "I work with datasets, preprocessing, feature engineering, model training, evaluation, and deployment to build machine learning systems that solve real-world prediction problems.",
  },
];

function FeatureCard({
  feature,
  opacity,
  y,
  scale,
  blur,
  clip,
}: {
  feature: (typeof FEATURES)[number];
  opacity: any;
  y: any;
  scale: any;
  blur: any;
  clip: any;
}) {
  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        filter: blur,
        clipPath: clip,
      }}
      className="absolute left-8 right-8 md:left-20 md:right-auto max-w-[620px] pointer-events-auto"
    >
      <div className="mb-6 flex items-center gap-4">
        <span className="text-white/40 text-sm md:text-base tracking-[0.4em] font-bold">
          {feature.number}
        </span>

        <div className="h-px w-20 bg-white/30" />

        <span className="text-white/50 text-xs md:text-sm uppercase tracking-[0.35em]">
          {feature.tag}
        </span>
      </div>

      <h2 className="font-sans font-bold uppercase tracking-tighter leading-[0.85em] text-white text-[4.2rem] sm:text-[5.5rem] md:text-[6.8rem] lg:text-[7.5rem] drop-shadow-2xl">
        {feature.title}
      </h2>

      <p className="mt-8 max-w-xl text-white/70 text-base md:text-xl leading-relaxed">
        {feature.description}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        {feature.tag.split(" / ").map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/60 backdrop-blur-md"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function FeatureOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Feature 1
  const opacity1 = useTransform(
    scrollYProgress,
    [0.03, 0.13, 0.28, 0.36],
    [0, 1, 1, 0]
  );
  const y1 = useTransform(scrollYProgress, [0.03, 0.13, 0.36], [120, 0, -90]);
  const scale1 = useTransform(scrollYProgress, [0.03, 0.13, 0.36], [0.92, 1, 0.96]);
  const blur1 = useTransform(
    scrollYProgress,
    [0.03, 0.13, 0.28, 0.36],
    ["blur(14px)", "blur(0px)", "blur(0px)", "blur(12px)"]
  );
  const clip1 = useTransform(
    scrollYProgress,
    [0.03, 0.13],
    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]
  );

  // Feature 2
  const opacity2 = useTransform(
    scrollYProgress,
    [0.34, 0.46, 0.62, 0.7],
    [0, 1, 1, 0]
  );
  const y2 = useTransform(scrollYProgress, [0.34, 0.46, 0.7], [120, 0, -90]);
  const scale2 = useTransform(scrollYProgress, [0.34, 0.46, 0.7], [0.92, 1, 0.96]);
  const blur2 = useTransform(
    scrollYProgress,
    [0.34, 0.46, 0.62, 0.7],
    ["blur(14px)", "blur(0px)", "blur(0px)", "blur(12px)"]
  );
  const clip2 = useTransform(
    scrollYProgress,
    [0.34, 0.46],
    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]
  );

  // Feature 3
  const opacity3 = useTransform(
    scrollYProgress,
    [0.66, 0.78, 0.92, 1],
    [0, 1, 1, 0]
  );
  const y3 = useTransform(scrollYProgress, [0.66, 0.78, 1], [120, 0, -90]);
  const scale3 = useTransform(scrollYProgress, [0.66, 0.78, 1], [0.92, 1, 0.96]);
  const blur3 = useTransform(
    scrollYProgress,
    [0.66, 0.78, 0.92, 1],
    ["blur(14px)", "blur(0px)", "blur(0px)", "blur(12px)"]
  );
  const clip3 = useTransform(
    scrollYProgress,
    [0.66, 0.78],
    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]
  );

  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="relative h-full w-full md:w-1/2 flex items-center">
          {/* Left progress line */}
          <div className="absolute left-5 md:left-10 top-1/2 h-[55vh] w-px -translate-y-1/2 bg-white/10">
            <motion.div
              style={{ height: progressHeight }}
              className="w-full bg-white/70"
            />
          </div>

          {/* Background glow */}
          <motion.div
            style={{ opacity: scrollYProgress }}
            className="absolute left-0 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-white/5 blur-3xl"
          />

          <FeatureCard
            feature={FEATURES[0]}
            opacity={opacity1}
            y={y1}
            scale={scale1}
            blur={blur1}
            clip={clip1}
          />

          <FeatureCard
            feature={FEATURES[1]}
            opacity={opacity2}
            y={y2}
            scale={scale2}
            blur={blur2}
            clip={clip2}
          />

          <FeatureCard
            feature={FEATURES[2]}
            opacity={opacity3}
            y={y3}
            scale={scale3}
            blur={blur3}
            clip={clip3}
          />
        </div>
      </div>
    </div>
  );
}