import Link from 'next/link'
import { Share2, Send, Globe, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary via-blue-700 to-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ISMT</span>
              </div>
              <div>
                <p className="font-bold">ISMT</p>
                <p className="text-xs text-white/70">Management & Technology</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Shaping leaders and innovators for a better tomorrow through world-class education and mentorship.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-secondary">Programs</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/programs/bsc-it" className="hover:text-secondary transition">B.Sc. IT</Link></li>
              <li><Link href="/programs/bba" className="hover:text-secondary transition">B.B.A.</Link></li>
              <li><Link href="/programs/bhm" className="hover:text-secondary transition">B.H.M.</Link></li>
              <li><Link href="/programs/cybersecurity" className="hover:text-secondary transition">Cybersecurity</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="#" className="hover:text-accent transition">About Us</Link></li>
              <li><Link href="#" className="hover:text-accent transition">Admissions</Link></li>
              <li><Link href="#" className="hover:text-accent transition">Contact</Link></li>
              <li><Link href="#" className="hover:text-accent transition">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-accent">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <Link href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-foreground transition">
                <Share2 size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-foreground transition">
                <Send size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-foreground transition">
                <Globe size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-foreground transition">
                <Mail size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>&copy; 2024 International School of Management and Technology. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-accent transition">Privacy Policy</Link>
              <Link href="#" className="hover:text-accent transition">Terms of Service</Link>
              <Link href="#" className="hover:text-accent transition">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
