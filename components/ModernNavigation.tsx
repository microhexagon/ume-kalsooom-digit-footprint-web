'use client'

import { useState } from 'react'
import Image from 'next/image'

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function ModernNavigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'track', label: 'Track' },
    { id: 'analyze', label: 'Analyze' },
    { id: 'optimize', label: 'Optimize' },
    { id: 'about', label: 'About' },
  ]

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl">
      <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/20 rounded-full px-8 py-4 shadow-2xl shadow-purple-500/20">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-lg rotate-45 animate-pulse"></div>
              <div className="absolute inset-1 bg-black rounded-lg rotate-45"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    text-base font-medium transition-all duration-300 relative
                    ${activeSection === item.id 
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400' 
                      : 'text-gray-300 hover:text-white'
                    }
                  `}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-cyan-500"></span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-cyan-400"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-cyan-500/20">
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`
                      w-full text-left px-4 py-2 rounded-lg transition-all duration-300
                      ${activeSection === item.id 
                        ? 'bg-gradient-to-r from-pink-500/20 to-cyan-500/20 text-cyan-400' 
                        : 'text-gray-300 hover:bg-white/5'
                      }
                    `}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
