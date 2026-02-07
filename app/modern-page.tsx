'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/ModernNavigation'
import HeroSection from '@/components/sections/HeroSection'
import TrackSection from '@/components/sections/TrackSection'
import AnalyzeSection from '@/components/sections/AnalyzeSection'
import OptimizeSection from '@/components/sections/OptimizeSection'
import AboutSection from '@/components/sections/AboutSection'
import FloatingElements from '@/components/FloatingElements'

export default function ModernHome() {
  const [activeSection, setActiveSection] = useState('home')

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HeroSection />
      case 'track':
        return <TrackSection />
      case 'analyze':
        return <AnalyzeSection />
      case 'optimize':
        return <OptimizeSection />
      case 'about':
        return <AboutSection />
      default:
        return <HeroSection />
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-purple-950/20 to-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <FloatingElements />
      
      {/* Grid Background */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20"></div>
      
      {/* Navigation */}
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Content */}
      <div className="relative z-10 animate-fade-in">
        {renderSection()}
      </div>
    </main>
  )
}
