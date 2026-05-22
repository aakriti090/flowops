"use client";
import { useEffect, useRef } from "react";

export default function useSectionObserver(setBgColor, color, setInView) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio;

        // Trigger background color as soon as section is at least 10% visible
        if (ratio > 0.1 && setBgColor) {
          setBgColor(color);
        }

        // Trigger scroll-based animations
        if (setInView) {
          setInView(ratio > 0.1);
        }
      },
      {
        // multiple thresholds = smoother + more accurate detection
        threshold: Array.from({ length: 11 }, (_, i) => i / 10),
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [setBgColor, color, setInView]);

  return ref;
}
