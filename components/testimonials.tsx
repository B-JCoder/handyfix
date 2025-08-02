import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "St. Louis, MO",
      rating: 5,
      text: "HandyFix LLC transformed our kitchen beyond our expectations. The team was professional, punctual, and delivered exceptional quality work. Highly recommended!",
      service: "Kitchen Renovation",
    },
    {
      name: "Mike Rodriguez",
      location: "Clayton, MO",
      rating: 5,
      text: "Outstanding drywall repair service! They fixed water damage in our living room and you can't even tell there was ever an issue. Great attention to detail.",
      service: "Drywall Repair",
    },
    {
      name: "Emily Chen",
      location: "University City, MO",
      rating: 5,
      text: "Professional painting service from start to finish. They helped us choose the perfect colors and the finish is flawless. Will definitely use them again.",
      service: "Interior Painting",
    },
    {
      name: "David Thompson",
      location: "Webster Groves, MO",
      rating: 5,
      text: "Excellent flooring installation! The team was efficient, clean, and the hardwood floors look amazing. Great value for the quality of work.",
      service: "Flooring Installation",
    },
    {
      name: "Lisa Martinez",
      location: "Kirkwood, MO",
      rating: 5,
      text: "HandyFix LLC handled multiple repairs around our home with professionalism and skill. Fair pricing and excellent customer service throughout.",
      service: "Handyman Services",
    },
    {
      name: "Robert Wilson",
      location: "Brentwood, MO",
      rating: 5,
      text: "Amazing bathroom renovation! They completed the project on time and within budget. The tile work is beautiful and everything functions perfectly.",
      service: "Bathroom Renovation",
    },
  ]

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4">What Our Customers Say</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Don't just take our word for it. Here's what our satisfied customers have to say about our work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className="flex items-center mb-3 sm:mb-4">
                <Quote className="text-gray-400 mr-2" size={18} />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={14} />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">"{testimonial.text}"</p>

              <div className="border-t border-gray-200 pt-3 sm:pt-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-black text-sm sm:text-base">{testimonial.name}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm font-medium text-gray-600">{testimonial.service}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
