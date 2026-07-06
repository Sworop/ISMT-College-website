import { Users, Globe, Zap, BookOpen, Award, Building2 } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Expert Faculty',
    description: 'Learn from PhD-qualified professors with decades of industry experience and research excellence.'
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Access international partnerships and exchange programs with leading universities worldwide.'
  },
  {
    icon: Zap,
    title: 'Modern Technology',
    description: 'State-of-the-art labs, smart classrooms, and AI-powered learning management systems.'
  },
  {
    icon: BookOpen,
    title: 'Flexible Programs',
    description: 'Choose from full-time, part-time, and online courses tailored to your schedule and goals.'
  },
  {
    icon: Award,
    title: 'Career Support',
    description: 'Dedicated placement cell, internship opportunities, and career counseling throughout your journey.'
  },
  {
    icon: Building2,
    title: 'Campus Facilities',
    description: 'Modern library, sports complex, auditorium, cafeteria, and comfortable residential facilities.'
  }
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white via-muted to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4 border border-primary/20">
            <span className="text-primary font-semibold text-sm">Why Choose ISMT</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">What Sets Us Apart</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive features and benefits that set us apart from other institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon
            const colors = ['from-blue-600', 'from-orange-600', 'from-emerald-600', 'from-yellow-600', 'from-red-600', 'from-purple-600']
            const bgColor = colors[idx % colors.length]
            return (
              <div key={idx} className="group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-muted hover:border-primary/30">
                <div className="mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${bgColor} to-blue-700 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg`}>
                    <IconComponent className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
