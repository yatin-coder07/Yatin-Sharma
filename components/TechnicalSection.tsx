"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

type SkillScene = {
  title: string;
  skills: string;
  image: string;
};

const scenes: SkillScene[] = [
  {
    title: "Frontend",
    skills: "HTML5 CSS3 JAVASCRIPT TYPESCRIPT REACT NEXT.JS TAILWIND CSS",
    image: "/skills/React.png",
  },
  {
    title: "Backend",
    skills:
      "PYTHON DJANGO FASTAPI DJANGO REST FRAMEWORK NODE.JS EXPRESS.JS REST APIS WEBSOCKETS SQL POSTGRESQL REDIS SUPABASE",
    image: "/skills/Python.png",
  },
  {
    title: "Agentic AI",
    skills:
      "LLM API INTEGRATION LANGCHAIN LANGGRAPH RAG PIPELINES VECTOR DATABASES SEMANTIC SEARCH PROMPT ENGINEERING AI AGENTS MCP MULTI AGENT SYSTEMS",
    image: "/skills/chatgpt.png",
  },
  {
    title: "Machine Learning",
    skills:
      "PANDAS NUMPY SCIKIT-LEARN MATPLOTLIB SEABORN FEATURE ENGINEERING DATA PREPROCESSING MODEL EVALUATION TRAINING AND DEPLOYING MODELS",
    image: "/skills/chatgpt.png",
  },
  {
    title: "DevOps",
    skills: "GIT GITHUB VERCEL RENDER DOCKER HOSTINGER AWS KUBERNETES",
    image: "/skills/github.png",
  },
];

function AnimatedWord({
  word,
  step,
  totalSteps,
  progress,
}: {
  word: string;
  step: number;
  totalSteps: number;
  progress: MotionValue<number>;
}) {
  const revealStart = 0.15;
  const revealEnd = 0.84;
  const stepSize = (revealEnd - revealStart) / totalSteps;

  const start = revealStart + step * stepSize;
  const end = start + stepSize * 0.85;

  const wordOpacity = useTransform(progress, [start, end], [0, 1]);
  const wordY = useTransform(progress, [start, end], [18, 0]);

  return (
    <span className="relative inline-block text-white/15">
      {word}

      <motion.span
        style={{ opacity: wordOpacity, y: wordY }}
        className="absolute left-0 top-0 text-white"
      >
        {word}
      </motion.span>
    </span>
  );
}

function InlineImage({
  scene,
  step,
  totalSteps,
  progress,
}: {
  scene: SkillScene;
  step: number;
  totalSteps: number;
  progress: MotionValue<number>;
}) {
  const revealStart = 0.15;
  const revealEnd = 0.84;
  const stepSize = (revealEnd - revealStart) / totalSteps;

  const imageStart = revealStart + step * stepSize;
  const imageWidthEnd = imageStart + stepSize * 1.15;
  const doorStart = imageStart + stepSize * 0.35;
  const doorEnd = imageStart + stepSize * 1.25;

  const imageWidth = useTransform(
    progress,
    [imageStart, imageWidthEnd],
    ["0px", "260px"]
  );

  const imageOpacity = useTransform(
    progress,
    [imageStart - 0.02, imageStart + 0.02],
    [0, 1]
  );

  const leftDoor = useTransform(
    progress,
    [doorStart, doorEnd],
    ["0%", "-105%"]
  );

  const rightDoor = useTransform(
    progress,
    [doorStart, doorEnd],
    ["0%", "105%"]
  );

  const imageScale = useTransform(progress, [doorStart, doorEnd], [1.2, 1]);

  return (
    <motion.span
      style={{ width: imageWidth, opacity: imageOpacity }}
      className="relative mx-2 inline-block h-[58px] translate-y-[6px] overflow-hidden rounded-2xl bg-white/5 shadow-[0_25px_70px_rgba(255,255,255,0.12)] sm:h-[72px] md:mx-4 md:h-[90px] lg:h-[112px] xl:h-[125px]"
    >
      <motion.span
        style={{ scale: imageScale }}
        className="relative block h-full w-full"
      >
        <Image
          src={scene.image}
          alt={scene.title}
          fill
          className="object-contain"
        />
      </motion.span>

      <motion.span
        style={{ x: leftDoor }}
        className="absolute left-0 top-0 z-10 h-full w-1/2 bg-black"
      />

      <motion.span
        style={{ x: rightDoor }}
        className="absolute right-0 top-0 z-10 h-full w-1/2 bg-black"
      />
    </motion.span>
  );
}

function Scene({
  scene,
  index,
  total,
  progress,
}: {
  scene: SkillScene;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const opacity = useTransform(
    localProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  const y = useTransform(localProgress, [0, 0.1, 0.9, 1], [60, 0, 0, -60]);

  const scale = useTransform(
    localProgress,
    [0, 0.1, 0.9, 1],
    [0.98, 1, 1, 0.98]
  );

  const words = scene.skills.split(" ");
  const middleIndex = Math.floor(words.length / 2);
  const totalSteps = words.length + 1;

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute inset-0 flex items-center will-change-transform"
    >
      <div className="w-full px-5 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1500px]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-white/35 md:text-sm">
              {String(index + 1).padStart(2, "0")} / Technical Stack
            </p>

            <h2 className="mb-6 font-sans text-[2.5rem] font-bold uppercase leading-[0.85em] tracking-tighter text-white md:text-[4.5rem] lg:text-[6.5rem] xl:text-[8rem]">
              {scene.title}
            </h2>

            <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[1.875rem] font-bold uppercase leading-[0.95em] tracking-tighter sm:text-[2.5rem] md:gap-x-4 md:text-[3.3rem] lg:text-[4.3rem] xl:text-[5rem]">
              {words.map((word, wordIndex) => {
                const shouldShowImage = wordIndex === middleIndex;

                const wordStep =
                  wordIndex < middleIndex ? wordIndex : wordIndex + 1;

                return (
                  <span
                    key={`${scene.title}-${word}-${wordIndex}`}
                    className="contents"
                  >
                    {shouldShowImage && (
                      <InlineImage
                        scene={scene}
                        step={middleIndex}
                        totalSteps={totalSteps}
                        progress={localProgress}
                      />
                    )}

                    <AnimatedWord
                      word={word}
                      step={wordStep}
                      totalSteps={totalSteps}
                      progress={localProgress}
                    />
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TechnicalSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      id="technical"
      className="relative h-[550vh] bg-black"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-black">
        <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.82)_100%)]" />

        <div className="pointer-events-none absolute left-0 top-0 z-20 h-40 w-full bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-40 w-full bg-gradient-to-t from-black to-transparent" />

        {scenes.map((scene, index) => (
          <Scene
            key={scene.title}
            scene={scene}
            index={index}
            total={scenes.length}
            progress={scrollYProgress}
          />
        ))}

        <div className="absolute bottom-8 left-5 z-30 text-[10px] uppercase tracking-[0.35em] text-white/30 md:left-12">
          Scroll Skills
        </div>
      </div>
    </section>
  );
}