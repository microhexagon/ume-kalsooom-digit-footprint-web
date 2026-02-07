import type { Metadata } from 'next'
import { Orbitron, Outfit } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '700', '900']
})

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '600', '700']
})

export const metadata: Metadata = {
  title: 'Digital Footprint - Your Online Trace',
  description: 'Learn about digital footprint, online privacy, and how to protect your digital identity',
  keywords: 'digital footprint, online privacy, internet safety, cybersecurity, data protection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${outfit.variable} font-outfit`}>
        <div className="grid-background"></div>
        {children}
      </body>
    </html>
  )
}
