'use client'
import { useEffect, useRef } from 'react'

interface ContactHeroProps { accentColor?: string }

export default function ContactHero({ accentColor = '#1a1a1a' }: ContactHeroProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setTimeout(() => ref.current?.classList.add('opacity-100', 'translate-y-0'), 300)
  }, [])

  return (
    <section className="relative min-h-[70vh] flex flex-col justify-end pb-16 px-6 lg:px-12 max-w-7xl mx-auto pt-32">
      <div ref={ref} className="opacity-0 translate-y-8 transition-all duration-1000 ease-out">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] block mb-6" style={{ color: `${accentColor}60` }}>
          Contact Us
        </span>
        <h1 className="font-['Playfair_Display'] text-[clamp(2.5rem,7vw,7rem)] font-bold leading-[0.95] max-w-4xl" style={{ color: accentColor }}>
          We&apos;ve got a great
          <br />
          <span className="italic" style={{ color: `${accentColor}60` }}>feeling about this</span>
        </h1>
      </div>
    </section>
  )
}