'use client'
import { useEffect, useRef } from 'react'

interface TeamMember { name: string; role: string; img: string }
interface TeamSectionProps { accentColor?: string }

const team: TeamMember[] = [
  { name: 'Alex Chen', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
  { name: 'Sarah Kim', role: 'Head of UX', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
  { name: 'James Okafor', role: 'Lead Engineer', img: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80' },
  { name: 'Mia Torres', role: 'Product Strategist', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
  { name: 'Dan Walsh', role: 'Frontend Dev', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
  { name: 'Priya Singh', role: 'UI Designer', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
]

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('opacity-100', 'translate-y-0') },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ transitionDelay: `${index * 80}ms` }} className="opacity-0 translate-y-8 transition-all duration-700 group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4]" style={{ backgroundColor: '#d0e8f5' }}>
        <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-4 left-4 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <p className="text-sm font-medium">{member.role}</p>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="font-['Playfair_Display'] font-bold text-xl" style={{ color: '#0d3b5e' }}>{member.name}</h3>
        <p className="text-sm mt-1" style={{ color: '#0d3b5e80' }}>{member.role}</p>
      </div>
    </div>
  )
}

export default function TeamSection({ accentColor = '#1a1a1a' }: TeamSectionProps) {
  const headRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = headRef.current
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
      <div ref={headRef} className="opacity-0 translate-y-8 transition-all duration-700 mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: `${accentColor}60` }}>Our People</span>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-4">
          <h2 className="font-['Playfair_Display'] text-4xl lg:text-6xl font-bold" style={{ color: accentColor }}>
            Meet the <span className="italic" style={{ color: `${accentColor}60` }}>team</span>
          </h2>
          <p className="max-w-sm leading-relaxed" style={{ color: `${accentColor}70` }}>
            A passionate group of designers, strategists and engineers who love what they do.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {team.map((member, i) => <TeamCard key={member.name} member={member} index={i} />)}
      </div>
    </section>
  )
}