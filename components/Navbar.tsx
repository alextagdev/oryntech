'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top announcement banner — full width */}
      <div className="text-center py-2 text-xs text-gray-400 border-b border-purple-900/20" style={{ background: 'rgba(10,0,18,0.8)', backdropFilter: 'blur(12px)' }}>
        Replace 10+ Expensive Tools With One AI-Powered System. Introducing The Complete Business OS for Professionals.
      </div>

      {/* Centered nav container — same max-width as content */}
      <div className="max-w-6xl mx-auto px-6 py-3">
        <div
          className="flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300"
          style={scrolled ? {
            background: 'rgba(10,0,18,0.75)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(107,33,168,0.25)',
            boxShadow: '0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
          } : {
            background: 'rgba(10,0,18,0.45)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <img
              src="https://oryntech-seven.vercel.app/assets/logo.svg"
              alt="Oryntech"
              className="w-8 h-8"
            />
            <span className="text-white font-semibold text-base">Oryntech</span>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-7">
            <button className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium">
              Platform
              <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Pricing</a>
            <button className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium">
              Resources
              <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 hover:text-white transition-colors hover:bg-white/8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </button>
            <button
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.9), rgba(107,33,168,0.9))',
                border: '1px solid rgba(124,58,237,0.5)',
                boxShadow: '0 0 16px rgba(124,58,237,0.3)',
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
