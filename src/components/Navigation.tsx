'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image src="/app_icon.png" alt="Iron Oracle" width={32} height={32} className="rounded-xl" />
            <span className="text-lg font-black text-white tracking-tight group-hover:text-primary transition-colors">
              Iron Oracle
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-primary hover:bg-orange-500 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-all hover:shadow-glow"
            >
              Download Free
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-400 hover:text-white p-1"
              aria-label="Toggle menu"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                {isOpen ? (
                  <>
                    <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </>
                ) : (
                  <>
                    <line x1="2" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="2" y1="11" x2="20" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="2" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/5 flex flex-col gap-4 pb-2">
            <Link href="/#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>
              Features
            </Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-gray-400 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>
              How It Works
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-400 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white text-sm font-bold px-5 py-3 rounded-lg text-center"
            >
              Download Free
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
