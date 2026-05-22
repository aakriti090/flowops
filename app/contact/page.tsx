'use client'
import Navbar from '@/components/Navbar'
import ContactHero from '@/components/ContactHero'
import ContactForm from '@/components/ContactForm'
import ContactInfo from '@/components/ContactInfo'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <main style={{ backgroundColor: '#f0ebff' }} className="min-h-screen overflow-x-hidden">
      <Navbar />
      <ContactHero accentColor="#3b0d6b" />
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <ContactForm accentColor="#7E49AC" />
          <ContactInfo accentColor="#7E49AC" />
        </div>
      </section>
      <Footer bgColor="#d1b0d7" />
    </main>
  )
}