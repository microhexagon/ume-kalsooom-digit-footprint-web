'use client'

import { useEffect, useState } from 'react'

export default function FloatingElements() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Colorful Floating Orbs */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-20 animate-float-slow"></div>
      <div className="fixed top-40 right-20 w-40 h-40 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-float-slow" style={{ animationDelay: '1s' }}></div>
      <div className="fixed bottom-20 left-1/4 w-36 h-36 bg-purple-500 rounded-full blur-3xl opacity-20 animate-float-slow" style={{ animationDelay: '2s' }}></div>
      <div className="fixed top-1/3 right-1/3 w-28 h-28 bg-cyan-400 rounded-full blur-3xl opacity-15 animate-float-slow" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Small Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="fixed w-2 h-2 rounded-full animate-float-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
            background: i % 3 === 0 ? '#ec4899' : i % 3 === 1 ? '#06b6d4' : '#a855f7',
            boxShadow: `0 0 10px ${i % 3 === 0 ? '#ec4899' : i % 3 === 1 ? '#06b6d4' : '#a855f7'}`,
          }}
        />
      ))}

      {/* Glowing Lines */}
      <div className="fixed top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
      <div className="fixed top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-500/10 to-transparent"></div>
    </>
  )
}
