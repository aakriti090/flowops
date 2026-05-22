"use client";

import { motion } from "framer-motion";
import useSectionObserver from "@/hooks/useSectionObserver";
import { useState, useEffect } from "react";

type StatementProps = {
  setBgColor: (color: string) => void;
};

// Example logos — replace with your image URLs
const logos = [
  "/logos/l1.png",
  "/logos/l2.png",
  "/logos/l3.png",
  "/logos/l4.png",
  "/logos/l5.png",
  "/logos/l6.png",
  "/logos/l7.png",
  "/logos/l8.png",
  "/logos/l9.png",
  "/logos/l10.png",
];

export default function Statement({ setBgColor }: StatementProps) {
  // When Statement section is in view → set purple background
  const ref = useSectionObserver(setBgColor, "#B99AFF");

  // State to control which group of logos is shown
  const [groupIndex, setGroupIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % 2); // 0 -> first 5, 1 -> next 5
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Get current 5 logos
  const currentLogos = logos.slice(groupIndex * 5, groupIndex * 5 + 5);

  return (
    <section
      ref={ref}
      className="min-h-screen px-4 sm:px-6 md:px-10 flex flex-col items-center justify-center text-white text-center space-y-10 sm:space-y-14 md:space-y-16 py-16 sm:py-20"
    >
      <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-8xl leading-[1.1] font-medium">
        We design, build and ship <br />
        world-class digital products <br />
        for forward-thinking brands.
      </h2>

      {/* Logos Row */}
      <motion.div
        key={groupIndex}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.8 }}
        className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 md:gap-20 lg:gap-32"
      >
        {currentLogos.map((logo, index) => (
          <motion.img
            key={logo}
            src={logo}
            alt={`Logo ${index + 1}`}
            className="h-10 w-20 sm:h-14 sm:w-24 md:h-16 md:w-28 lg:h-20 lg:w-32 object-contain"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.15 }}
          />
        ))}
      </motion.div>
    </section>
  );
}