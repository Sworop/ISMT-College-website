'use client'

import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Programs } from '@/components/programs'
import { About } from '@/components/about'
import { Features } from '@/components/features'
import { Testimonials } from '@/components/testimonials'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Programs />
      <About />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
