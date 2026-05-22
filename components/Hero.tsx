"use client";
import { useState } from "react";
import useSectionObserver from "@/hooks/useSectionObserver";

type HeroProps = {
  setBgColor: (color: string) => void;
};

export default function Hero({ setBgColor }: HeroProps) {
  const ref = useSectionObserver(setBgColor, "#f3f3e9");
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(!clicked);
  }

  return (
    <section
      ref={ref}
      className="h-[80vh] sm:h-[70vh] md:h-[80vh] px-6 sm:px-10 pt-6 pb-20 relative"
    >
      {/* Top Row: Logo + Icon */}
      <div className="flex items-start justify-between mb-8 sm:mb-16">
        <div className="text-lg sm:text-xl font-semibold tracking-wide">
          FLOWOPS
        </div>

        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer" onClick={handleClick}>
            <img
              src="/icons/smily.png"
              alt="icon"
              className="w-10 h-11"
              style={{
                transform: clicked ? "rotate(360deg)" : "rotate(0deg)",
                transition: "transform 0.2s linear",
              }}
            />
          </div>
        </div>
      </div>

      {/* Hero Text */}
      <h1 className="text-[70px] sm:text-[100px] md:text-[130px] leading-[1.05] sm:leading-[1.05] font-[500] pt-2 sm:pt-[15px]">
        Extraordinary <br />
        Digital Experiences
      </h1>
    </section>
  );
}
