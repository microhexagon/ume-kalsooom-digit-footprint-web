'use client'

import { useState } from 'react'

interface NavigationProps {
  activePage: string
  setActivePage: (page: string) => void
}

export default function Navigation({ activePage, setActivePage }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'what', label: 'What is it?' },
    { id: 'types', label: 'Types' },
    { id: 'impact', label: 'Impact' },
    { id: 'protect', label: 'Protection' },
  ]

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId)
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="bg-primary-dark/80 backdrop-blur-lg border-b border-accent-cyan/20 sticky top-0 z-50 shadow-lg shadow-accent-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="font-orbitron text-2xl font-black text-gradient cursor-pointer hover:scale-105 transition-transform duration-300 tracking-wider"
          >
            DIGITAL FOOTPRINT
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 z-50"
          >
            <span className="w-6 h-0.5 bg-accent-cyan rounded transition-all"></span>
            <span className="w-6 h-0.5 bg-accent-cyan rounded transition-all"></span>
            <span className="w-6 h-0.5 bg-accent-cyan rounded transition-all"></span>
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-300 relative overflow-hidden group
                    ${activePage === item.id 
                      ? 'bg-accent-cyan/15 text-accent-cyan shadow-lg shadow-accent-cyan/20' 
                      : 'text-gray-300 hover:text-accent-cyan hover:bg-accent-cyan/10'
                    }
                  `}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></span>
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-accent-cyan/20">
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`
                      w-full text-left px-4 py-3 rounded-lg font-semibold transition-all duration-300
                      ${activePage === item.id 
                        ? 'bg-accent-cyan/15 text-accent-cyan' 
                        : 'text-gray-300 hover:bg-accent-cyan/10 hover:text-accent-cyan'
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
