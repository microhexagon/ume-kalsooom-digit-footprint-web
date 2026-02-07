'use client'

import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-16">
      <div className="max-w-6xl w-full">
        {/* Main Heading */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 animate-gradient">
              Every Click{' '}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 animate-gradient">
              Has a Story
            </span>
          </h1>
          <p className="text-gray-300 text-xl md:text-2xl font-light">
            Track, Analyze, and Optimize Your Digital Footprint
          </p>
        </div>

        {/* Center Interactive Area */}
        <div className="relative flex items-center justify-center my-20">
          {/* Left Card - IP Address */}
          <div className="absolute left-0 md:left-10 top-1/2 -translate-y-1/2 z-20">
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 w-52 shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">Your IP Address</h3>
              <p className="text-gray-400 text-sm mb-2">IP Address</p>
              <p className="text-white text-2xl font-bold">192.168.1.1</p>
            </div>
          </div>

          {/* Center Cursor with Sparkles */}
          <div className="relative">
            <div className="w-64 h-64 relative flex items-center justify-center">
              {/* Sparkle Effect */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full animate-sparkle"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${i * 45}deg) translateY(-80px)`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
              
              {/* Main Cursor */}
              <div className="relative z-10 cursor-pointer group">
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full blur-2xl opacity-75 group-hover:opacity-100 animate-pulse"></div>
                <svg className="w-32 h-32 relative z-10 drop-shadow-2xl" viewBox="0 0 100 100" fill="none">
                  <path d="M20 20 L20 80 L50 60 L40 90 L50 90 L60 60 L80 80 Z" fill="url(#cursorGradient)" />
                  <defs>
                    <linearGradient id="cursorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Glow Lines */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                <div className="absolute top-1/2 left-0 w-40 h-px bg-gradient-to-r from-transparent to-cyan-500/50"></div>
                <div className="absolute top-1/2 right-0 w-40 h-px bg-gradient-to-l from-transparent to-pink-500/50"></div>
              </div>
            </div>
          </div>

          {/* Right Cards Stack */}
          <div className="absolute right-0 md:right-10 top-1/2 -translate-y-1/2 space-y-4 z-20">
            {/* Device Info Card */}
            <div className="bg-black/60 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 w-56 shadow-2xl shadow-purple-500/20 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">Device Info</h3>
              <p className="text-gray-300 text-sm">MacOS • Chrome 92</p>
              <p className="text-gray-300 text-sm">1440x900</p>
            </div>

            {/* Location Card */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 w-56 shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">Your City</h3>
              <p className="text-gray-300 text-sm">San Francisco, CA, US</p>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-20">
          <p className="text-gray-400 text-xl md:text-2xl mb-2">
            Just one <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-semibold">click</span>...
          </p>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 text-3xl md:text-4xl font-bold animate-gradient">
            This is what you leave behind
          </p>
        </div>

        {/* Bottom Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          {/* IP Graph Card */}
          <div className="bg-black/40 backdrop-blur-xl border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/50 transition-all duration-300 group">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-pink-400 font-semibold">Your IP Address</div>
            </div>
            <div className="h-20 relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                <path
                  d="M0,40 Q25,20 50,35 T100,30 T150,45 T200,25"
                  fill="none"
                  stroke="url(#pinkGradient)"
                  strokeWidth="3"
                  className="group-hover:stroke-width-4 transition-all"
                />
                <defs>
                  <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* City Graph Card */}
          <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-cyan-400 font-semibold">Your City</div>
            </div>
            <div className="h-20 relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                <path
                  d="M0,60 Q50,10 100,40 T200,30"
                  fill="none"
                  stroke="url(#cyanGradient)"
                  strokeWidth="3"
                  className="group-hover:stroke-width-4 transition-all"
                />
                <defs>
                  <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Donut Chart Card */}
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 flex items-center justify-center">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1f2937" strokeWidth="12" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#donutGradient)"
                  strokeWidth="12"
                  strokeDasharray="175 251"
                  strokeLinecap="round"
                  className="animate-spin-slow"
                />
                <defs>
                  <linearGradient id="donutGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
