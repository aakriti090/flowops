'use client'
import { useState, useRef, useEffect } from 'react'

interface ContactFormProps { accentColor?: string }

export default function ContactForm({ accentColor = '#1a1a1a' }: ContactFormProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '', budget: '' })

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

  const inputClass = "w-full bg-transparent py-4 text-base focus:outline-none transition-colors duration-200 border-b"

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: accentColor }}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-['Playfair_Display'] text-3xl font-bold mb-3" style={{ color: accentColor }}>Message sent!</h3>
        <p className="text-lg" style={{ color: `${accentColor}70` }}>We&apos;ll be in touch soon.</p>
      </div>
    )
  }

  return (
    <div ref={ref} className="opacity-0 translate-y-8 transition-all duration-700">
      <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-bold mb-10" style={{ color: accentColor }}>
        Submit a <span className="italic" style={{ color: `${accentColor}60` }}>brief</span>
      </h2>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <label className="text-xs uppercase tracking-widest block mb-2" style={{ color: `${accentColor}60` }}>Name *</label>
            <input type="text" required placeholder="Your full name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
              style={{ borderColor: `${accentColor}25`, color: accentColor }}
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest block mb-2" style={{ color: `${accentColor}60` }}>Email *</label>
            <input type="email" required placeholder="your@email.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
              style={{ borderColor: `${accentColor}25`, color: accentColor }}
            />
          </div>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest block mb-2" style={{ color: `${accentColor}60` }}>Company</label>
          <input type="text" placeholder="Your company name" value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClass}
            style={{ borderColor: `${accentColor}25`, color: accentColor }}
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest block mb-2" style={{ color: `${accentColor}60` }}>Budget Range</label>
          <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className={`${inputClass} cursor-pointer`}
            style={{ borderColor: `${accentColor}25`, color: form.budget ? accentColor : `${accentColor}50` }}
          >
            <option value="" disabled>Select a range</option>
            <option value="10k-25k">$10k – $25k</option>
            <option value="25k-50k">$25k – $50k</option>
            <option value="50k-100k">$50k – $100k</option>
            <option value="100k+">$100k+</option>
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest block mb-2" style={{ color: `${accentColor}60` }}>Tell us about your project *</label>
          <textarea required rows={5} placeholder="Describe your project, goals, timeline..."
            value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${inputClass} resize-none`}
            style={{ borderColor: `${accentColor}25`, color: accentColor }}
          />
        </div>
        <button type="submit"
          className="group flex items-center gap-3 font-bold px-8 py-4 rounded-full text-lg hover:opacity-80 transition-all duration-300"
          style={{ backgroundColor: accentColor, color: 'white' }}
        >
          Send message
          <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
        </button>
      </form>
    </div>
  )
}