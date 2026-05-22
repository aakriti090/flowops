'use client'
import { useEffect, useRef, useState } from 'react'

interface StatsSectionProps { bgColor?: string }

const stats = [
  { value: 18, suffix: '+', label: 'Years of experience' },
  { value: 200, suffix: '+', label: 'Projects delivered' },
  { value: 95, suffix: '%', label: 'Client satisfaction' },
  { value: 30, suffix: '+', label: 'Team members' },
]

function CountUp({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = 0
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / 1800, 1)
      setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target])
  return <span>{count}{suffix}</span>
}

export default function StatsSection({ bgColor = '#1a1a1a' }: StatsSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-white/40">By the Numbers</span>
          <h2 className="font-['Playfair_Display'] text-4xl lg:text-6xl font-bold text-white mt-4">
            Proven <span className="italic text-white/40">track record</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="border-t border-white/10 pt-8">
              <div className="font-['Playfair_Display'] text-5xl lg:text-7xl font-bold text-white mb-3">
                <CountUp target={stat.value} suffix={stat.suffix} started={started} />
              </div>
              <p className="text-white/40 text-sm tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-24 overflow-hidden border-t border-b border-white/10 py-5">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {Array.from({ length: 3 }).flatMap((_, gi) =>
              ['Websites', 'Mobile Apps', 'UX Design', 'React.js', 'eCommerce', 'AI & Automation', 'Design Systems', 'Laravel'].map((tag, i) => (
                <span key={`${gi}-${i}`} className="text-white/30 text-sm font-medium uppercase tracking-widest flex items-center gap-12">
                  {tag}<span className="w-1.5 h-1.5 rounded-full bg-white/20 inline-block" />
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}