import {
  ArrowRight,
  Star,
  Hammer,
  Paintbrush,
  Home,
  Shield,
  Clock,
  Users,
  Award,
  CheckCircle,
  Target,
} from "lucide-react"
import Link from "next/link"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { ContactForm } from "@/components/contact-form"
import { BeforeAfterGallery } from "@/components/before-after-gallery"

export default function HomePage() {
  const services = [
    { icon: Paintbrush, name: "Painting", description: "Interior & exterior painting" },
    { icon: Home, name: "Drywall Repair", description: "Professional drywall services" },
    { icon: Hammer, name: "Flooring", description: "All types of flooring installation" },
    { icon: Shield, name: "Handyman Services", description: "General home repairs" },
  ]

  const whyChooseUs = [
    { icon: Shield, title: "Trust", description: "Licensed and insured professionals" },
    { icon: Star, title: "Experience", description: "10+ years in home improvement" },
    { icon: Clock, title: "Reliability", description: "On-time service guaranteed" },
    { icon: Users, title: "Professionalism", description: "Courteous and skilled team" },
  ]

  const aboutStats = [
    { number: "500+", label: "Projects Completed" },
    { number: "10+", label: "Years Experience" },
    { number: "100%", label: "Customer Satisfaction" },
    { number: "24/7", label: "Emergency Service" },
  ]

  return (
    <div className="pt-16">
      {/* Hero Section with Enhanced UI */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.75) contrast(1.1)" }}
          >
            <source src="https://v1.pinimg.com/videos/iht/expMp4/v2/bb/81/36/bb813654b8725d2476e92c9e396c0eda_720w.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-10">
          <div className="absolute top-20 left-4 sm:left-10 w-16 h-16 sm:w-32 sm:h-32 bg-white/5 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-40 right-4 sm:right-20 w-12 h-12 sm:w-24 sm:h-24 bg-white/3 rounded-full blur-lg animate-float delay-1000"></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 sm:w-40 sm:h-40 bg-white/4 rounded-full blur-2xl animate-float delay-2000"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-8 sm:py-12">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 sm:px-4 py-2 mb-4 sm:mb-6 animate-fade-in text-xs sm:text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium">Licensed & Insured • 10+ Years Experience</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight animate-slide-up">
              <span className="block mb-1 sm:mb-2">Professional</span>
              <span className="block bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                Home Repair &
              </span>
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-pulse-slow">
                Renovation Services
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-6 sm:mb-8 max-w-3xl mx-auto opacity-90 animate-fade-in delay-300 leading-relaxed px-2">
              Transform your home with <span className="font-semibold text-yellow-400">quality craftsmanship</span>,
              <span className="font-semibold text-blue-400"> reliable service</span>, and
              <span className="font-semibold text-green-400"> precision workmanship</span> across St. Louis
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 mb-6 sm:mb-8 animate-fade-in delay-500 px-2">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[80px] sm:min-w-[100px]">
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-400">500+</div>
                <div className="text-xs sm:text-sm opacity-80">Projects</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[80px] sm:min-w-[100px]">
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-400">100%</div>
                <div className="text-xs sm:text-sm opacity-80">Satisfaction</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[80px] sm:min-w-[100px]">
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-400">24/7</div>
                <div className="text-xs sm:text-sm opacity-80">Support</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in delay-700 px-2 mb-8 sm:mb-12">
              <a
                href="#contact"
                className="group relative bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 flex items-center justify-center space-x-2 shadow-2xl hover:shadow-yellow-500/25 transform hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Get Free Estimate</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/services"
                className="group border-2 border-white/80 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center space-x-2 backdrop-blur-sm transform hover:scale-105 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                <span className="relative z-10">View Services</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 animate-fade-in delay-1000 px-2">
              <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
                <Shield className="text-green-400" size={14} />
                <span className="text-xs sm:text-sm">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
                <Star className="text-yellow-400 fill-current" size={14} />
                <span className="text-xs sm:text-sm">5-Star Rated</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
                <Clock className="text-blue-400" size={14} />
                <span className="text-xs sm:text-sm">Same Day Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
          <div className="absolute top-1/4 left-0 w-px h-16 sm:h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
          <div className="absolute top-1/3 right-0 w-px h-12 sm:h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
          <div className="absolute bottom-1/4 left-1/4 w-8 sm:w-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute bottom-1/3 right-1/4 w-10 sm:w-20 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* About Content */}
            <div className="animate-fade-in-up">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6">About HandyFix LLC</h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                With over 10 years of experience in the home improvement industry, HandyFix LLC has established itself
                as St. Louis's premier renovation and repair service. We pride ourselves on delivering exceptional
                craftsmanship, reliable service, and complete customer satisfaction.
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Our team of skilled professionals is dedicated to transforming your vision into reality, whether it's a
                small repair or a complete home renovation. We use only the highest quality materials and the latest
                techniques to ensure lasting results.
              </p>

              {/* Mission & Values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-2">Our Mission</h3>
                    <p className="text-sm text-gray-600">
                      To provide exceptional home improvement services that exceed expectations and build lasting
                      relationships.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-2">Our Values</h3>
                    <p className="text-sm text-gray-600">
                      Quality craftsmanship, honest pricing, reliable service, and complete customer satisfaction in
                      every project.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                {[
                  "Licensed and fully insured",
                  "10+ years of experience",
                  "Free estimates and consultations",
                  "Quality materials and workmanship",
                  "Competitive and transparent pricing",
                  "Emergency repair services available",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats & Image */}
            <div className="animate-fade-in-up delay-300">
              <div className="bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-lg">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {aboutStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl sm:text-3xl font-bold text-black mb-2">{stat.number}</div>
                      <div className="text-sm sm:text-base text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                  <h3 className="font-semibold text-black mb-4 text-center">Why Choose HandyFix LLC?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Quality Work</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="text-yellow-400 fill-current" size={16} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">On-Time Service</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="text-yellow-400 fill-current" size={16} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Fair Pricing</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="text-yellow-400 fill-current" size={16} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Customer Service</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="text-yellow-400 fill-current" size={16} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4">Our Services</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              From small repairs to complete renovations, we handle it all with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-4 sm:p-6 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-black to-gray-700 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <service.icon className="text-white" size={20} />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 group-hover:text-gray-800 transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-700 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12 animate-fade-in delay-700">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 text-black font-medium hover:underline transform hover:scale-105 transition-all duration-200"
            >
              <span>View All Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <div id="gallery">
        <BeforeAfterGallery />
      </div>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Why Choose HandyFix LLC?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering exceptional results that exceed your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2 group-hover:text-gray-800 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <div id="testimonials">
        <Testimonials />
      </div>

      {/* FAQ */}
      <FAQ />

      {/* Contact Form */}
      <div id="contact">
        <ContactForm />
      </div>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=800')] opacity-5"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 animate-fade-in-up">
            Ready to Transform Your Home?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 animate-fade-in-up delay-200 px-4">
            Get started with a free consultation and estimate for your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up delay-400 px-4">
            <a
              href="#contact"
              className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Get Free Estimate
            </a>
            <a
              href="tel:+13147842121"
              className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              Call Now: (314) 784-2121
            </a>
          </div>
        </div>
      </section>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col space-y-2 sm:space-y-3">
        {/* WhatsApp Button with original logo */}
        <a
          href="https://wa.me/13147842121"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm transform hover:scale-110 animate-bounce-slow"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
          </svg>
          <span className="hidden sm:inline font-medium text-sm">WhatsApp</span>
        </a>

        {/* Call Button with proper phone icon */}
        <a
          href="tel:+13147842121"
          className="bg-black text-white p-3 sm:p-4 rounded-full shadow-2xl hover:bg-gray-800 transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm transform hover:scale-110"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          <span className="hidden sm:inline font-medium text-sm">Call Now</span>
        </a>
      </div>
    </div>
  )
}
