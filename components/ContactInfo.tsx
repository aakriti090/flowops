'use client'
import { useEffect, useRef } from 'react'

interface ContactInfoProps { accentColor?: string }

export default function ContactInfo({ accentColor = '#1a1a1a' }: ContactInfoProps) {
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
    <div ref={ref} className="opacity-0 translate-y-8 transition-all duration-700">
      <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-bold mb-10" style={{ color: accentColor }}>
        Get in <span className="italic" style={{ color: `${accentColor}60` }}>touch</span>
      </h2>
      <div className="space-y-10">
        {[
          { label: 'We work globally', location: null, email: 'contact@humaan.com' },
          { label: 'USA', location: 'Los Angeles, CA', email: 'jason@humaan.com' },
          { label: 'Australia', location: 'Perth, WA', email: 'jay@humaan.com.au' },
        ].map((item) => (
          <div key={item.label}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] mb-3" style={{ color: `${accentColor}60` }}>{item.label}</h3>
            {item.location && <p className="mb-1" style={{ color: `${accentColor}70` }}>{item.location}</p>}
            <a href={`mailto:${item.email}`} className="font-medium text-lg underline underline-offset-4 hover:opacity-70 transition-opacity" style={{ color: accentColor }}>
              {item.email}
            </a>
          </div>
        ))}
        <div className="pt-6" style={{ borderTop: `1px solid ${accentColor}15` }}>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] mb-4" style={{ color: `${accentColor}60` }}>Follow us</h3>
          <div className="flex gap-4">
            {['Twitter/X', 'Instagram', 'LinkedIn'].map((s) => (
              <a key={s} href="#" className="text-sm px-4 py-1.5 rounded-full border transition-all hover:opacity-80"
                style={{ color: accentColor, borderColor: `${accentColor}25` }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}