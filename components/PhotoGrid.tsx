'use client'
import { useRef, useEffect } from 'react'

const col1 = [
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80',
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500&q=80',
  'https://images.unsplash.com/photo-1543269664-7eef42226a21?w=500&q=80',
]
const col2 = [
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=500&q=80',
  'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&q=80',
]
const col3 = [
  'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=500&q=80',
  'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=500&q=80',
  'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=500&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&q=80',
  'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=500&q=80',
]

interface ScrollColumnProps {
  images: string[]
  direction?: 'up' | 'down'
  speed?: number
}

function ScrollColumn({ images, direction = 'up', speed = 30 }: ScrollColumnProps) {
  const colRef = useRef<HTMLDivElement>(null)
  const posRef = useRef<number>(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const el = colRef.current
    if (!el) return
    const half = el.scrollHeight / 2
    const animate = () => {
      posRef.current += direction === 'up' ? speed / 100 : -(speed / 100)
      if (direction === 'up' && posRef.current >= half) posRef.current = 0
      if (direction === 'down' && posRef.current <= -half) posRef.current = 0
      el.style.transform = `translateY(${-posRef.current}px)`
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [direction, speed])

  return (
    <div className="overflow-hidden h-[600px] lg:h-[800px] rounded-2xl">
      <div ref={colRef} className="flex flex-col gap-4">
        {[...images, ...images].map((src, i) => (
          <div key={i} className="relative overflow-hidden rounded-xl flex-shrink-0 group">
            <img
              src={src}
              alt={`Team photo ${i}`}
              className="w-full h-48 lg:h-56 object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PhotoGrid() {
  return (
    <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#888] font-semibold">Life at Humaan</span>
        <h2 className="font-['Playfair_Display'] text-4xl lg:text-6xl font-bold text-[#1a1a1a] mt-3">
          Where work meets <span className="italic text-[#888]">life</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 overflow-hidden">
        <ScrollColumn images={col1} direction="up" speed={20} />
        <ScrollColumn images={col2} direction="down" speed={25} />
        <div className="hidden lg:block">
          <ScrollColumn images={col3} direction="up" speed={18} />
        </div>
      </div>
    </section>
  )
}