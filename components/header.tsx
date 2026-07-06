'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">ISMT</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">ISMT</h1>
              <p className="text-xs text-muted-foreground">International School of Management and Technology</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#programs" className="text-foreground hover:text-primary font-medium transition">Programs</Link>
          <Link href="#about" className="text-foreground hover:text-primary font-medium transition">About</Link>
          <Link href="#features" className="text-foreground hover:text-primary font-medium transition">Features</Link>
          <Link href="#contact" className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition font-medium">Contact Us</Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-border">
          <div className="px-4 py-4 space-y-4">
            <Link href="#programs" className="block text-foreground hover:text-primary font-medium">Programs</Link>
            <Link href="#about" className="block text-foreground hover:text-primary font-medium">About</Link>
            <Link href="#features" className="block text-foreground hover:text-primary font-medium">Features</Link>
            <Link href="#contact" className="block bg-primary text-white px-4 py-2 rounded-lg text-center font-medium">Contact Us</Link>
          </div>
        </div>
      )}
    </header>
  )
}
