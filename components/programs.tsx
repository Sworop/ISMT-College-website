import Link from 'next/link'
import { Code2, Briefcase, UtensilsCrossed, Lock, ArrowRight } from 'lucide-react'
import Image from 'next/image'

const programs = [
  {
    id: 'bsc-it',
    icon: Code2,
    title: 'B.Sc. Information Technology',
    description: 'Master the latest technologies and software development practices to become a digital innovator.',
    features: ['Web Development', 'Cloud Computing', 'Database Management', 'AI & Machine Learning'],
    image: '/it-program.png',
    color: 'bg-blue-50',
    accentColor: 'text-blue-600',
    bgColor: 'bg-blue-600'
  },
  {
    id: 'bba',
    icon: Briefcase,
    title: 'B.B.A. Business Administration',
    description: 'Develop leadership skills and business acumen to excel in the corporate world.',
    features: ['Business Strategy', 'Finance & Accounting', 'Marketing Management', 'HR Management'],
    image: '/bba-program.png',
    color: 'bg-orange-50',
    accentColor: 'text-orange-600',
    bgColor: 'bg-orange-600'
  },
  {
    id: 'bhm',
    icon: UtensilsCrossed,
    title: 'B.H.M. Hotel Management',
    description: 'Train for excellence in hospitality and create memorable guest experiences worldwide.',
    features: ['Hotel Operations', 'Guest Services', 'Event Management', 'Revenue Management'],
    image: '/bhm-program.png',
    color: 'bg-emerald-50',
    accentColor: 'text-emerald-600',
    bgColor: 'bg-emerald-600'
  },
  {
    id: 'cybersecurity',
    icon: Lock,
    title: 'Cybersecurity Specialization',
    description: 'Protect digital assets and become a cybersecurity expert in today\'s threat landscape.',
    features: ['Network Security', 'Ethical Hacking', 'Threat Analysis', 'Security Compliance'],
    image: '/cybersecurity-program.png',
    color: 'bg-red-50',
    accentColor: 'text-red-600',
    bgColor: 'bg-red-600'
  }
]

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-gradient-to-b from-white to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4 border border-primary/20">
            <span className="text-primary font-semibold text-sm">Our Degree Programs</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">Choose Your Path to Success</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four specialized programs designed to prepare you for a successful career in management and technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => {
            const IconComponent = program.icon
            return (
              <div key={program.id} className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white border border-muted hover:border-primary/30">
                <div className={`${program.bgColor} h-48 relative overflow-hidden`}>
                  <Image 
                    src={program.image} 
                    alt={program.title} 
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
                
                <div className="p-8">
                  <div className={`${program.accentColor} mb-3 inline-block p-2 bg-white rounded-lg`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{program.title}</h3>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{program.description}</p>
                  
                  <ul className="space-y-2 mb-8">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-foreground">
                        <div className={`w-1.5 h-1.5 rounded-full ${program.bgColor}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href={`#contact`} className={`inline-flex items-center gap-2 ${program.bgColor} text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all text-sm`}>
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
