"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ScrollSectionProps {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
}

export default function ScrollSection({ children, align = "left" }: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Fade in when entering center (0 to 0.5), fade out when leaving center (0.5 to 1.0)
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50]);

  let alignClass = "items-start justify-center pl-16 md:pl-32";
  if (align === "right") {
    alignClass = "items-end justify-center pr-16 md:pr-32 text-right";
  } else if (align === "center") {
    alignClass = "items-center justify-center text-center";
  }

  return (
    <div ref={ref} className="h-screen w-full flex flex-col justify-center snap-center">
      <motion.div
        style={{ opacity, y }}
        className={`w-full max-w-7xl mx-auto flex flex-col ${alignClass}`}
      >
        <div className="max-w-xl p-8 bg-pagani-bg/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
