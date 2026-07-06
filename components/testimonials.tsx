import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Raj Kumar',
    role: 'Software Engineer at Google',
    program: 'B.Sc. IT',
    text: 'ISM\'s curriculum gave me the perfect foundation for tech. The practical projects and industry exposure helped me land my dream job.',
    avatar: '👨‍💼'
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Manager at Microsoft',
    program: 'B.B.A.',
    text: 'The business skills I learned at ISM, combined with real-world internships, prepared me perfectly for corporate leadership.',
    avatar: '👩‍💼'
  },
  {
    name: 'Arjun Singh',
    role: 'Cybersecurity Consultant',
    program: 'Cybersecurity Specialization',
    text: 'The specialized cybersecurity program at ISM is incredible. I landed a role in a top multinational within months of graduation.',
    avatar: '👨‍💻'
  },
  {
    name: 'Neha Patel',
    role: 'Hotel General Manager',
    program: 'B.H.M.',
    text: 'ISM\'s hospitality program gave me hands-on experience in luxury hotels. I\'ve built a thriving career in the industry.',
    avatar: '👩‍🍳'
  }
]

export function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">Student Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from our alumni who have achieved remarkable success in their careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed text-sm italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">{testimonial.program}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
