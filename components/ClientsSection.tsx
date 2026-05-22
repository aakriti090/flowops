'use client'
import { useEffect, useRef } from 'react'

interface ClientsSectionProps { accentColor?: string }

const clients = ['Google', 'Microsoft', 'Spotify', 'Figma', 'Slack', 'Notion', 'Stripe', 'Airbnb']

export default function ClientsSection({ accentColor = '#1a1a1a' }: ClientsSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('opacity-100', 'translate-y-0') },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div ref={ref} className="opacity-0 translate-y-8 transition-all duration-700">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: `${accentColor}60` }}>Clients</span>
        <h2 className="font-['Playfair_Display'] text-4xl lg:text-6xl font-bold mt-4 mb-16" style={{ color: accentColor }}>
          Trusted by <span className="italic" style={{ color: `${accentColor}60` }}>great brands</span>
        </h2>
      </div>

      <div className="overflow-hidden border-t border-b py-8" style={{ borderColor: `${accentColor}15` }}>
        <div className="flex gap-16 animate-marquee">
          {[...clients, ...clients].map((name, i) => (
            <span key={i} className="font-bold text-2xl tracking-tight whitespace-nowrap flex-shrink-0 transition-opacity duration-300 cursor-pointer hover:opacity-100" style={{ color: accentColor, opacity: 0.2 }}>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-24 rounded-3xl p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8" style={{ backgroundColor: accentColor }}>
        <div>
          <h3 className="font-['Playfair_Display'] text-3xl lg:text-5xl font-bold text-white">
            Ready to build something <span className="italic text-white/50">great?</span>
          </h3>
          <p className="text-white/50 mt-4 text-lg max-w-lg">Let&apos;s talk about your project and how we can help bring it to life.</p>
        </div>
        <a href="/contact" className="flex-shrink-0 font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-all duration-300" style={{ backgroundColor: 'white', color: accentColor }}>
          Get in touch →
        </a>
      </div>
    </section>
  )
}