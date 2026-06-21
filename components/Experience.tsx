"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const experiences = [
  {
    title: "Full Stack",
    subtitle: "Developer Intern",
    company: "OBRIVE INDUSTRIES",
    image: "/content-str-main.webp", // You can update the image paths as needed
    href: "#",
    id: "obrive",
  },
  {
    title: "Freelancer",
    subtitle: "Web Solutions",
    company: "CLIENTS & AGENCY WORK",
    image: "/editorial-main.jpg", // Update image
    href: "#",
    id: "freelancer",
  },
];

const ExperienceTeaser = ({ experience }: { experience: (typeof experiences)[0] }) => {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <Link
      ref={ref}
      href={experience.href}
      data-show-cursor="true"
      data-cursor-target="See Role"
      className="relative flex items-center justify-center h-screen md:h-[110vh] w-full overflow-hidden group bg-black cursor-none"
    >
      {/* Text - Scaled down font sizes compared to Projects */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 text-center px-4"
      >
        <span className="block text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] font-bold uppercase tracking-tighter text-[#d9d9d9] leading-[0.85em]">
          {experience.title}
        </span>

        <span className="block text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6.5rem] xl:text-[7rem] font-serif italic font-normal text-[#d9d9d9] leading-[0.85em] mt-2 md:-mt-2">
          {experience.subtitle}
        </span>
      </motion.div>

      {/* Company / Client info */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-12 md:bottom-14 text-[#adadad] z-20 text-center px-6">
        <span className="text-[0.75rem] md:text-[1rem] uppercase tracking-[0.25em]">
          {experience.company}
        </span>
      </div>

      {/* Background */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute top-[-15%] left-0 w-full h-[130%] z-0"
      >
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover opacity-60"
          priority
        />

        <div className="absolute inset-0 bg-black/50" />
      </motion.div>
    </Link>
  );
};

export default function Experience() {
  return (
    <section id="experience" className="bg-white">
      {/* Section Heading */}
      <div className="py-24 md:py-40">
        <div className="container mx-auto px-6">
          <h2 className="text-center leading-none">
            <motion.span
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block font-serif italic text-[5rem] sm:text-[7rem] md:text-[8.75rem] lg:text-[11rem] text-gray-900 mr-0 md:mr-16"
            >
              My
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block font-bold uppercase tracking-tighter text-[5rem] sm:text-[7rem] md:text-[8.75rem] lg:text-[11rem] text-gray-900 ml-0 md:ml-20 -mt-4 md:-mt-8"
            >
              Experience
            </motion.span>
          </h2>
        </div>
      </div>

      {/* Experience Teasers */}
      <div>
        {experiences.map((exp) => (
          <ExperienceTeaser key={exp.id} experience={exp} />
        ))}
      </div>
    </section>
  );
}
