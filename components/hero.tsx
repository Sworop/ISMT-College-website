import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-blue-600 to-blue-700 text-white py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-5 w-80 h-80 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-5 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-sm font-semibold border border-secondary/40">
              Excellence in Education
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 text-balance">
              Shape Your Future at ISMT
            </h1>
            <p className="text-lg text-white/95 mb-8 leading-relaxed max-w-xl">
              Discover world-class education in Business Administration, Information Technology, Hospitality Management, and Cybersecurity. Build a career that matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#programs" className="inline-flex items-center justify-center bg-secondary hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold transition gap-2 shadow-lg">
                Explore Programs <ArrowRight size={20} />
              </Link>
              <Link href="#contact" className="inline-flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold transition border border-white/30">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="relative">
            <Image 
              src="/hero-banner.png" 
              alt="ISMT Campus - Students studying together" 
              width={500}
              height={400}
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
            <div className="absolute -bottom-8 -right-8 bg-accent text-primary p-6 rounded-xl shadow-xl max-w-xs">
              <p className="font-bold text-lg mb-2">Join 500+ Students</p>
              <p className="text-sm">Building their future with world-class education at ISMT</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition">
            <div className="text-3xl md:text-4xl font-bold mb-2 text-accent">500+</div>
            <p className="text-sm text-white/80">Active Students</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition">
            <div className="text-3xl md:text-4xl font-bold mb-2 text-secondary">25+</div>
            <p className="text-sm text-white/80">Expert Faculty</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition">
            <div className="text-3xl md:text-4xl font-bold mb-2 text-accent">95%</div>
            <p className="text-sm text-white/80">Success Rate</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition">
            <div className="text-3xl md:text-4xl font-bold mb-2 text-secondary">20+</div>
            <p className="text-sm text-white/80">Years Excellence</p>
          </div>
        </div>
      </div>
    </section>
  )
}
