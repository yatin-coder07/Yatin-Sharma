"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LazyAnimationProps {
  children: ReactNode;
  animation?: "fade-right" | "fade-left" | "fade-up" | "fade-down" | "zoom-in";
  delay?: number;
  className?: string;
}

export default function LazyAnimation({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
}: LazyAnimationProps) {
  const getVariants = () => {
    switch (animation) {
      case "fade-right":
        return {
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0 },
        };
      case "fade-left":
        return {
          hidden: { opacity: 0, x: 50 },
          visible: { opacity: 1, x: 0 },
        };
      case "fade-down":
        return {
          hidden: { opacity: 0, y: -50 },
          visible: { opacity: 1, y: 0 },
        };
      case "zoom-in":
        return {
          hidden: { opacity: 0, scale: 0.8 },
          visible: { opacity: 1, scale: 1 },
        };
      case "fade-up":
      default:
        return {
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0 },
        };
    }
  };

  return (
    <motion.div
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
