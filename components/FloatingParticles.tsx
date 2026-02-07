'use client'

export default function FloatingParticles() {
  const particles = [
    { left: '10%', delay: '0s' },
    { left: '30%', delay: '2s' },
    { left: '50%', delay: '4s' },
    { left: '70%', delay: '1s' },
    { left: '90%', delay: '3s' },
  ]

  return (
    <>
      {particles.map((particle, index) => (
        <div
          key={index}
          className="fixed w-1 h-1 bg-accent-cyan rounded-full pointer-events-none z-10 animate-float shadow-lg shadow-accent-cyan"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </>
  )
}
