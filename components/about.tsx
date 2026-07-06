import { CheckCircle } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">About ISMT</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              International School of Management and Technology (ISMAT) has been a beacon of academic excellence for over 20 years. We combine traditional values with modern education to create globally competitive professionals.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our faculty comprises industry experts and seasoned educators committed to fostering innovation, critical thinking, and ethical leadership among our students.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Industry-aligned curriculum',
                'Modern campus infrastructure',
                'Global partnerships',
                'Placement assistance',
                'Scholarship programs',
                'International exposure'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="text-primary flex-shrink-0" size={24} />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition">
              Download Prospectus
            </button>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 rounded-2xl p-8 h-96 flex items-center justify-center border-2 border-primary/20">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-4">ISMT</div>
                <p className="text-2xl font-semibold text-foreground mb-2">International School of</p>
                <p className="text-2xl font-semibold text-foreground">Management and Technology</p>
                <p className="text-accent font-bold text-lg mt-4">Excellence in Education</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <p className="text-sm text-muted-foreground">Years of Excellence</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="text-3xl font-bold text-primary mb-2">5K+</div>
                <p className="text-sm text-muted-foreground">Alumni Network</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <p className="text-sm text-muted-foreground">Placement Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
