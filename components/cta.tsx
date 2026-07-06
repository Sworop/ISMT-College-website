import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function CTA() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-primary via-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Transform Your Future?</h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              Join thousands of successful graduates from ISMT. Start your journey to excellence today.
            </p>

            <form className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <select className="w-full px-6 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="">Select Program</option>
                <option value="bsc-it">B.Sc. Information Technology</option>
                <option value="bba">B.B.A. Business Administration</option>
                <option value="bhm">B.H.M. Hotel Management</option>
                <option value="cyber">Cybersecurity Specialization</option>
              </select>
              <button className="w-full bg-accent text-primary px-6 py-3 rounded-lg font-bold hover:bg-accent/90 transition">
                Get Free Consultation
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-accent/50 transition">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-lg mb-2">Our Location</h3>
                  <p className="text-white/80">123 Academic Boulevard, Education Hub, Metro City, IN 400001</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-accent/50 transition">
              <div className="flex items-start gap-4">
                <Phone className="text-accent mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-lg mb-2">Phone</h3>
                  <p className="text-white/80">+91 9876 543 210</p>
                  <p className="text-white/80">+91 7654 321 098</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-accent/50 transition">
              <div className="flex items-start gap-4">
                <Mail className="text-accent mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-lg mb-2">Email</h3>
                  <p className="text-white/80">admissions@ismcollege.edu</p>
                  <p className="text-white/80">info@ismcollege.edu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
