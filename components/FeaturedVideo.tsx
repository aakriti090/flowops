"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function FeaturedVideo() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const controls = useAnimation();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const sectionCenter = rect.top + rect.height / 2;

      const middleTop = windowHeight * 0.4;
      const middleBottom = windowHeight * 0.6;

      if (sectionCenter > middleTop && sectionCenter < middleBottom) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger animation ONLY when scrolling into view
  useEffect(() => {
    if (isActive) {
      controls.start("fullscreen");
    } else {
      controls.start("normal");
    }
  }, [isActive, controls]);

  return (
    <motion.section
      ref={sectionRef}
      initial={false}
      animate={controls}
      variants={{
        normal: {
          height: "900px",
          paddingLeft: "2.5rem",
          paddingRight: "2.5rem",
          paddingBottom: "8rem",
        },
        fullscreen: {
          height: "115vh",
          paddingLeft: "0rem",
          paddingRight: "0rem",
          paddingBottom: "50px",
        },
      }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full"
    >
      <motion.div
        className="overflow-hidden h-full"
        animate={isActive ? { borderRadius: "0px" } : { borderRadius: "40px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >

        <video
          src="/videos/v1.mp4"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
        />
      </motion.div>
    </motion.section>
  );
}