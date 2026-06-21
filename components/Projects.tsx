"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const projects = [
  {
    title: "AI Job",
    subtitle: "Portal",
    client: "RAG / Resume Parsing / Job Matching",
    image: "/content-str-main.webp",
    href: "https://jobify-frontend-seven.vercel.app/",
    id: "aijobportal",
  },
  {
    title: "House Price",
    subtitle: "Prediction",
    client: "Machine Learning / Django / Next.js",
    image: "/magic-mind-main.jpg",
    href: "https://www.linkedin.com/posts/yatin-sharma-12a34428b_machinelearning-python-django-activity-7470522217223593984-eKyl?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZZ87IBwjegKLYrVm9CDuOZrF2mitO7YJA",
    id: "houseprice",
  },
  {
    title: "Doctor Asst.",
    subtitle: "AI MCP",
    client: "AI / Healthcare / Agentic Workflow",
    image: "/digital-mar-main.webp",
    href: "https://www.linkedin.com/posts/yatin-sharma-12a34428b_built-an-agentic-ai-doctor-assistant-using-activity-7444289998511747072-Z2a1?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZZ87IBwjegKLYrVm9CDuOZrF2mitO7YJA",
    id: "doctorassistant",
  },
];

const ProjectTeaser = ({ project }: { project: any }) => {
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
      href={project.href}
      target={project.href !== "#" ? "_blank" : undefined}
      data-show-cursor="true"
      data-cursor-target="view"
      className="relative flex items-center justify-center h-screen md:h-[110vh] w-full overflow-hidden group bg-black cursor-pointer"
    >
      {/* Text */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 text-center px-4"
      >
        <span className="block text-[3rem] sm:text-[5rem] md:text-[6rem] lg:text-[8rem] xl:text-[10rem] font-bold uppercase tracking-tighter text-[#d9d9d9] leading-[0.85em] lg:mb-9">
          {project.title}
        </span>

        <span className="block text-[4.5rem] sm:text-[7rem] md:text-[8.13rem] lg:text-[11rem] xl:text-[9rem] font-serif italic font-normal text-[#d9d9d9] leading-[0.85em] -mt-4 md:-mt-8">
          {project.subtitle}
        </span>
      </motion.div>

      {/* Client / Tech info */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-12 md:bottom-14 text-[#adadad] z-20 text-center px-6">
        <span className="text-[0.75rem] md:text-[1rem] uppercase tracking-[0.25em]">
          {project.client}
        </span>
      </div>

      {/* Background */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute top-[-15%] left-0 w-full h-[130%] z-0"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover opacity-60"
          priority
        />

        <div className="absolute inset-0 bg-black/30" />
      </motion.div>
    </Link>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="bg-white">
      {/* Projects Section Heading */}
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
              Selected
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
              Projects
            </motion.span>
          </h2>
        </div>
      </div>

      {/* Project Teasers */}
      <div>
        {projects.map((project) => (
          <ProjectTeaser key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}