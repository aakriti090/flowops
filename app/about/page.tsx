'use client'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import PhotoGrid from '@/components/PhotoGrid'
import ValuesSection from '@/components/ValuesSection'
import StatsSection from '@/components/StatsSection'
import TeamSection from '@/components/TeamSection'
import ClientsSection from '@/components/ClientsSection'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: '#e8f4fd' }} className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection accentColor="#0d3b5e" />
      <PhotoGrid />
      <ValuesSection accentColor="#0d3b5e" />
      <StatsSection bgColor="#0d3b5e" />
      <TeamSection accentColor="#0d3b5e" />
      <ClientsSection accentColor="#0d3b5e" />
      <Footer bgColor="#0d3b5e" />
    </main>
  )
}