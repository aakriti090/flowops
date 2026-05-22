"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedVideo from "@/components/FeaturedVideo";
import Statement from "@/components/Statement";
import TeamSection1 from "@/components/TeamSection1";
import News from "@/components/News";
import FooterCTA from "@/components/FooterCTA";
import CardsGrid from "@/components/CardsGrid";

export default function Home() {
  // Controls global background color
  const [bgColor, setBgColor] = useState<string>("#F6F5EB"); // hero bg

  return (
    <div
      className="transition-colors duration-500 ease-in-out"
      style={{ backgroundColor: bgColor }}
    >
      <Navbar />

      {/* Each section updates background when in view */}
      <Hero setBgColor={setBgColor} />
      <FeaturedVideo/>
      <Statement setBgColor={setBgColor} />
      <CardsGrid setBgColor={setBgColor} />
      <TeamSection1 />
      <News />
      <FooterCTA />
    </div>
  );
}
