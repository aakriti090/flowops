'use client'
import { useEffect, useRef } from 'react'

interface Value { number: string; title: string; description: string }
interface ValuesSectionProps { accentColor?: string }

const values: Value[] = [
  { number: '01', title: 'Human First', description: "We put people at the centre of every decision. Whether it's our clients, their users, or our team — humans drive every choice we make." },
  { number: '02', title: 'Craft & Care', description: 'We obsess over the details. Beautiful code, thoughtful design, and products that feel considered from the ground up.' },
  { number: '03', title: 'Open Collaboration', description: 'The best work comes from genuine partnership. We embed with your team, share thinking early, and build together.' },
  { number: '04', title: 'Endless Curiosity', description: "We stay at the frontier of technology and design because standing still isn't an option in a world that never stops evolving." },
]

function ValueCard({ value, index, accentColor }: { value: Value; index: number; accentColor: string }) {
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
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms`, borderTopColor: `${accentColor}20` }}
      className="opacity-0 translate-y-10 transition-all duration-700 group border-t pt-8 pb-10"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <span className="text-xs font-mono tracking-widest" style={{ color: `${accentColor}50` }}>{value.number}</span>
          <h3 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-bold mt-2 group-hover:translate-x-2 transition-transform duration-300" style={{ color: accentColor }}>
            {value.title}
          </h3>
          <p className="leading-relaxed mt-4 max-w-lg" style={{ color: `${accentColor}70` }}>{value.description}</p>
        </div>
        <div className="w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 mt-6 transition-all duration-300 group-hover:opacity-80" style={{ borderColor: `${accentColor}30` }}>
          <svg className="w-4 h-4" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function ValuesSection({ accentColor = '#1a1a1a' }: ValuesSectionProps) {
  const headingRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = headingRef.current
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
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div ref={headingRef} className="opacity-0 translate-y-8 transition-all duration-700">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: `${accentColor}60` }}>Our Values</span>
          <h2 className="font-['Playfair_Display'] text-4xl lg:text-6xl font-bold mt-4 leading-tight" style={{ color: accentColor }}>
            What we<br /><span className="italic" style={{ color: `${accentColor}60` }}>believe in</span>
          </h2>
          <p className="leading-relaxed mt-6 text-lg" style={{ color: `${accentColor}70` }}>
            Our values aren&apos;t words on a wall. They shape how we hire, how we work, and how we hold ourselves accountable every single day.
          </p>
          <div className="mt-12 w-48 h-48 rounded-full flex items-center justify-center" style={{ backgroundColor: `${accentColor}08` }}>
            <div className="w-32 h-32 rounded-full flex items-center justify-center" style={{ backgroundColor: `${accentColor}12` }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: accentColor }}>
                <span className="font-['Playfair_Display'] font-bold text-xl text-white">H</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          {values.map((v, i) => <ValueCard key={v.number} value={v} index={i} accentColor={accentColor} />)}
        </div>
      </div>
    </section>
  )
}