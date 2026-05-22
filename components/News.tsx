"use client";

import { useRef } from "react";

type ScrollDirection = "next" | "prev";

export default function News() {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: ScrollDirection) => {
    if (!sliderRef.current) return;
    const scrollAmount = 340;
    sliderRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 md:py-24 bg-[#f3f3e9]">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-10 gap-4">
        <h3 className="pl-4 md:pl-10 text-3xl md:text-5xl lg:text-6xl font-semibold pb-4 md:pb-10">
          What’s New
        </h3>

        <div className="flex gap-3 pr-4 md:pr-10 pb-4 md:pb-10">
          <button
            onClick={() => scroll("prev")}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition"
          >
            ←
          </button>
          <button
            onClick={() => scroll("next")}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition"
          >
            →
          </button>
        </div>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="px-4 md:px-10 flex gap-4 md:gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {/* CARD 1 */}
        <Card
          img="/cards/n1.jpg"
          tag="Site Launch"
          title="Surveillance Watch:"
          desc="An interactive data visualisation highlighting global surveillance connections"
          btn="Explore"
        />

        {/* CARD 2 */}
        <Card
          img="/cards/n2.jpg"
          tag="Site Launch"
          title="Unearthed:"
          desc="An all new website to showcase the teams expertise across innovation in the resources sector."
          btn="Check it out"
        />

        {/* CARD 3 */}
        <Card
          img="/cards/3.webp"
          tag="Milestone"
          title="Humaaniversary:"
          desc="Celebrating 14 years of making extraordinary digital products with our incredible team."
        />

        {/* CARD 4 */}
        <Card
          img="/cards/4.webp"
          tag="Site Launch"
          title="My Mind Check:"
          desc="An evidence-based digital mental health and wellbeing check-in for Australian schools."
          btn="View Website"
        />

        {/* CARD 5 */}
        <Card
          img="/cards/5.webp"
          tag="Awards"
          title="Australian Web Awards:"
          desc="15 nominations and 2 wins, including Best in show: Design."
        />

        {/* CARD 6 */}
        <Card
          img="/cards/6.webp"
          tag="Site Launch"
          title="Fair Go Finance:"
          desc="Flexible personal finance has an all new website."
          btn="Let's go"
        />

        {/* CARD 7 */}
        <Card
          img="/cards/7.webp"
          tag="New Human"
          title="Welcome Niaal:"
          desc="Long time friend of the team, Niaal Holder joins as our new Agency Director."
        />

        {/* CARD 8 */}
        <Card
          img="/cards/8.webp"
          tag="Brand New"
          title="Headless Humaan:"
          desc="A fresh new look for humaan.com - our sixth iteration. Please, take a look around."
        />

        {/* CARD 9 */}
        <Card
          img="/cards/9.webp"
          tag="Festive"
          title="Season's Greenthings:"
          desc="2023, the year we embraced the morph suit... We hope you have a safe festive season!"
          btn="Humaan Christmas"
        />

        {/* CARD 10 */}
        <Card
          img="/cards/10.webp"
          tag="Site Launch"
          title="Cocos Keeling Islands:"
          desc="A beautiful new website for Australia's last unspoilt paradise."
          btn="Go explore"
        />

        {/* CARD 11 */}
        <Card
          img="/cards/11.webp"
          tag="Recognition"
          title="Access Awards:"
          desc="Talk n Walk wins Not-for-profit App of the Year by the Centre for Accessibility Australia."
        />

        {/* CARD 12 */}
        <Card
          img="/cards/12.webp"
          tag="Site Launch"
          title="Alder Tapware:"
          desc="Inspiration, innovation, design. An all new website for Alder tapware."
          btn="Check it out"
        />

        {/* CARD 13 */}
        <Card
          img="/cards/13.webp"
          tag="Figma"
          title="Humaan Annotations:"
          desc="A handy little tool from the labs that extends Figma's built in commenting functionality."
          btn="Try it out"
        />

        {/* CARD 14 */}
        <Card
          img="/cards/14.webp"
          tag="Site Launch"
          title="Loam Bio:"
          desc="Putting agriculture at the forefront of addressing climate change."
          btn="Visit Loam"
        />

        {/* CARD 15 */}
        <Card
          img="/cards/15.webp"
          tag="Get Loud"
          title="Loud Shirt Day:"
          desc="Proudly 'wearing it loud' today for Loud Shirt Day - supporting children with hearing loss."
        />
      </div>
    </section>
  );
}

/* ---------------- CARD COMPONENT ---------------- */

function Card({
  img,
  tag,
  title,
  desc,
  btn,
}: {
  img: string;
  tag: string;
  title: string;
  desc: string;
  btn?: string;
}) {
  return (
    <div className="min-w-[260px] md:min-w-[300px] max-w-[260px] md:max-w-[300px]">
      <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
        <img src={img} className="w-full h-full object-cover" />
        <span className="absolute bottom-3 md:bottom-4 left-3 md:left-4 bg-white text-xs md:text-sm px-3 md:px-4 py-1 rounded-full font-medium">
          {tag}
        </span>
      </div>

      <div className="mt-3 md:mt-4">
        <p className="text-[11px] md:text-[13px] text-gray-500 mb-2">
          30.07.24
        </p>

        <h4 className="leading-snug">
          <span className="font-semibold text-black text-[15px] md:text-[18px]">
            {title}
          </span>{" "}
          <span className="text-gray-500 text-[14px] md:text-[17px]">
            {desc}
          </span>
        </h4>

        {btn && (
          <button className="font-semibold rounded-full text-[14px] md:text-[16px] mt-3 bg-transparent hover:bg-black transition-colors duration-100 cursor-pointer hover:px-3 py-1">
            <span className="text-gray-500 underline underline-offset-4 hover:no-underline hover:text-white">
              {btn}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}