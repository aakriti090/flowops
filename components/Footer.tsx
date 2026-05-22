import Link from 'next/link'

interface FooterProps { bgColor?: string }

export default function Footer({ bgColor = '#FFE9EF' }: FooterProps) {
  return (
    <footer className="px-6 lg:px-12 py-16" style={{ backgroundColor: bgColor }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/20">
                <span className="text-white text-xs font-bold">H</span>
              </div>
              <span className="font-['Playfair_Display'] font-bold text-xl text-white">humaan</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              A digital agency crafting beautiful products and meaningful human experiences.
            </p>
          </div>
          {[
            { heading: 'Work', links: ['Case Studies', 'Websites', 'Mobile Apps', 'eCommerce'] },
            { heading: 'Company', links: ['About', 'Thinking', 'Careers', 'Contact'] },
            { heading: 'Expertise', links: ['UX Design', 'React.js', 'Headless CMS', 'AI & Automation'] },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40 mb-4">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-white/50 text-sm hover:text-white transition-colors">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">© {new Date().getFullYear()} Humaan. All rights reserved.</p>
          <div className="flex gap-6">
            {['Twitter/X', 'LinkedIn', 'Instagram'].map((s) => (
              <Link key={s} href="#" className="text-white/30 text-sm hover:text-white transition-colors">{s}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}