'use client'
import { useEffect, useRef } from 'react'

interface HeroSectionProps {
  accentColor?: string
}

export default function HeroSection({ accentColor = '#1a1a1a' }: HeroSectionProps) {
  const headingRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timers = [
      setTimeout(() => subRef.current?.classList.add('opacity-100', 'translate-y-0'), 200),
      setTimeout(() => headingRef.current?.classList.add('opacity-100', 'translate-y-0'), 400),
      setTimeout(() => bodyRef.current?.classList.add('opacity-100', 'translate-y-0'), 700),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="absolute top-32 right-12 grid-cols-6 gap-3 opacity-10 hidden lg:grid">
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
        ))}
      </div>

      <div ref={subRef} className="opacity-0 translate-y-4 transition-all duration-700">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] mb-8 block" style={{ color: `${accentColor}70` }}>
          About Us
        </span>
      </div>

      <div ref={headingRef} className="opacity-0 translate-y-8 transition-all duration-1000 ease-out">
        <h1 className="font-['Playfair_Display'] text-[clamp(3rem,9vw,9rem)] font-bold leading-[0.95] max-w-5xl" style={{ color: accentColor }}>
          Digital
          <br />
          <span className="italic" style={{ color: `${accentColor}60` }}>Products.</span>
          <br />
          Human
          <br />
          <span className="italic" style={{ color: `${accentColor}60` }}>Experiences.</span>
        </h1>
      </div>

      <div ref={bodyRef} className="opacity-0 translate-y-4 transition-all duration-700 mt-12 lg:mt-16 flex flex-col lg:flex-row gap-8 lg:gap-24 items-start">
        <p className="text-lg leading-relaxed max-w-xl" style={{ color: `${accentColor}80` }}>
          Human experiences are the foundation of everything we do — client relationships,
          team collaboration and an unwavering focus on the end user.
        </p>
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest [writing-mode:vertical-rl] mt-8" style={{ color: `${accentColor}40` }}>Scroll</span>
          <div className="w-px h-16 mt-2" style={{ background: `linear-gradient(to bottom, ${accentColor}40, transparent)` }} />
        </div>
      </div>

      <div className="absolute bottom-0 right-0 lg:right-12 w-64 lg:w-80 h-48 lg:h-64 rounded-2xl overflow-hidden">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=640&q=80" alt="Team" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ backgroundColor: `${accentColor}15` }} />
      </div>
    </section>
  )
}