"use client";

import { useEffect, useRef, useState } from "react";

function useSectionInView() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

type CountUpProps = {
  value: number;
  suffix?: string;
  duration?: number;
  trigger: boolean;
};

function CountUp({
  value,
  suffix = "",
  duration = 1200,
  trigger,
}: CountUpProps) {
  const [count, setCount] = useState<number>(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!trigger || hasAnimated.current) return;

    hasAnimated.current = true;

    let start = 0;
    const totalFrames = Math.round(duration / 16);
    const increment = value / totalFrames;

    const timer = setInterval(() => {
      start += increment;

      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [trigger, value, duration]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function TeamSection() {
  const { ref: statsRef, isVisible } = useSectionInView();

  return (
    <section className="px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32 bg-[#f3f3e9]">
      
      {/* Heading */}
      <h2 className="text-[42px] sm:text-[70px] md:text-[95px] lg:text-[120px] leading-[0.95] font-semibold text-[#1c2b18] mb-12 sm:mb-20 md:mb-30">
        Great work for <br />
        great{" "}
        <img
          src="/icons/smile.png"
          alt="smile"
          className="inline-block w-[40px] h-[40px] sm:w-[70px] sm:h-[70px] md:w-[100px] md:h-[100px] align-middle"
        />{" "}
        people.
      </h2>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 md:gap-14 items-start">

        {/* Left Content */}
        <div>
          <p className="text-black text-base sm:text-lg md:text-xl mb-5 sm:mb-6 pr-0 md:pr-5 leading-[1.6]">
            We put people first, understanding that a well-crafted product
            significantly impacts the lives of those who use it. By empowering
            users, we’re able to solve unique problems, accelerate progress and
            unlock potential for our clients.
          </p>

          <p className="text-black text-base sm:text-lg md:text-xl mb-8 sm:mb-10 pr-0 md:pr-5 leading-[1.6]">
            Our independent spirit drives our creative energy and approach to
            technology, allowing us to ensure quality and consistently deliver
            outstanding outcomes.
          </p>

          {/* Button */}
          <button
            className="group inline-flex items-center gap-1 bg-[#1c2b18] font-semibold px-4 py-2 rounded-full text-[14px] sm:text-[16px] mb-12 sm:mb-16 text-white transition-all duration-300 hover:bg-[#90f188]"
            style={{
              transform:
                "translateX(0%) translateY(0%) rotate(0deg) translateZ(0px)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform =
                "translateX(5%) translateY(-5%) rotate(-2deg) translateZ(0px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform =
                "translateX(0%) translateY(0%) rotate(0deg) translateZ(0px)")
            }
          >
            <span className="text-white group-hover:text-black transition-colors duration-300">
              About Us
            </span>

            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-[#90f188] group-hover:text-black transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12h14M13 5l6 7-6 7"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </button>

          {/* Stats */}
          <div
            ref={statsRef}
            className="mt-12 sm:mt-20 md:mt-32 lg:mt-45 grid grid-cols-1 gap-y-6 sm:gap-y-8 pr-0 md:pr-8"
          >
            {[
              { number: "100%", text: "In-house & independent" },
              { number: "15", text: "Years crafting digital experiences" },
              { number: "80+", text: "Awards from AWA, FWA, and Awwwards" },
            ].map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-[140px_1fr] md:grid-cols-[220px_1fr] items-start sm:items-center border-b border-gray-300 pb-6 sm:pb-10 gap-3 sm:gap-0"
              >
                {/* Number */}
                <span className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#1c2b18]">
                  {item.number === "100%" && (
                    <CountUp value={100} suffix="%" trigger={isVisible} />
                  )}

                  {item.number === "15" && (
                    <CountUp value={15} trigger={isVisible} />
                  )}

                  {item.number === "80+" && (
                    <CountUp value={80} suffix="+" trigger={isVisible} />
                  )}
                </span>

                {/* Text */}
                <span className="text-[18px] sm:text-[22px] md:text-[27px] text-[#1c2b18] leading-[1.1] font-medium sm:pl-4 md:pl-10">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <img
            src="/cards/team.webp"
            alt="Team"
            className="w-full h-full object-cover rounded-[20px] sm:rounded-[24px] md:rounded-[32px]"
          />
        </div>
      </div>
    </section>
  );
}