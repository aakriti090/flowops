"use client";

import useSectionObserver from "@/hooks/useSectionObserver";

type CardsGridProps = {
  setBgColor: (color: string) => void;
};

export default function CardsGrid({ setBgColor }: CardsGridProps) {
  // When CardsGrid is in view → set background color
  const ref = useSectionObserver(setBgColor, "#f3f3e9");

  return (
    <section
      ref={ref}
      className="px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto space-y-6 sm:space-y-8 md:space-y-10">

        {/* ===== TOP WEBSITE PREVIEW ===== */}
        <div
          className="min-h-[70vh] md:h-[120vh] rounded-[24px] md:rounded-[36px] shadow-xl p-4 sm:p-6 bg-cover bg-center bg-fixed relative overflow-hidden"
          style={{ backgroundImage: "url('/cards/c1.jpg')" }}
        >
          {/* TEXT on TOP — stays stable */}
          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 z-20">
            <h2 className="text-white text-lg sm:text-xl md:text-2xl font-semibold drop-shadow-xl">
              PIQUE
            </h2>
          </div>

          {/* VIDEO layer */}
          <div className="flex items-center justify-center h-full relative z-10">
            <video
              src="/cards/preview.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full sm:w-[90%] md:w-[80%] h-[50%] sm:h-[58%] md:h-[64.5%] object-cover rounded-[16px] md:rounded-[24px] shadow-2xl"
            />
          </div>
        </div>

        {/* ===== 2 COLUMN GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

          {/* LEFT CARD */}
          <div className="relative min-h-[70vh] md:h-[120vh] rounded-[24px] md:rounded-[36px] overflow-hidden">
            <video
              src="/videos/v2.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />

            <span className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 text-white text-lg sm:text-xl md:text-2xl font-semibold z-20">
              Sussex Taps
            </span>
          </div>

          {/* RIGHT CARD */}
          <div className="relative min-h-[70vh] md:h-[120vh] rounded-[24px] md:rounded-[36px] overflow-hidden">
            <img
              src="/videos/v3.webp"
              alt="Chalet"
              className="w-full h-full object-cover"
            />

            <span className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 text-white text-lg sm:text-xl md:text-2xl font-semibold">
              Chaleit
            </span>
          </div>
        </div>

        {/* ===== FULL WIDTH BOTTOM CARD ===== */}
        <div className="relative min-h-[70vh] md:h-[120vh] rounded-[24px] md:rounded-[36px] shadow-xl overflow-hidden">

          {/* ===== VIDEO BACKGROUND ===== */}
          <video
            src="/videos/v6.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            ref={(video) => {
              if (video) video.playbackRate = 0.5;
            }}
          />

          {/* ===== CENTER IMAGE ===== */}
          <div className="flex items-center justify-center h-full relative z-10 px-4">
            <img
              src="/videos/v4.png"
              alt="Center Preview"
              className="w-full sm:w-[85%] md:w-[70%] h-[45%] sm:h-[55%] md:h-[60%] object-cover rounded-[16px] md:rounded-[24px] shadow-2xl"
            />
          </div>

          {/* ===== BOTTOM-LEFT TEXT ===== */}
          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 z-20">
            <h2 className="text-white text-lg sm:text-xl md:text-2xl font-semibold drop-shadow-xl">
              Surveillance Watch
            </h2>
          </div>
        </div>

      </div>
    </section>
  );
}