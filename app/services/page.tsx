import type { Metadata } from "next"
import {
  Paintbrush,
  Hammer,
  Home,
  Fence,
  DoorOpen,
  Wrench,
  Grid3X3,
  Scissors,
  ChefHat,
  Trash2,
  CheckCircle,
  Clock,
  Shield,
  Star,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Our Services - HandyFix LLC | Professional Home Repair & Renovation",
  description:
    "Comprehensive home improvement services including painting, drywall, flooring, fencing, door repair, handyman services, tiling, carpeting, kitchen renovations, and demolition.",
  keywords:
    "painting services, drywall repair, flooring installation, fencing, door repair, handyman, tiling, carpeting, kitchen renovation, demolition",
}

export default function ServicesPage() {
  const services = [
    {
      icon: Paintbrush,
      name: "Painting",
      description: "Transform your space with professional painting services",
      fullDescription:
        "Professional interior and exterior painting services with premium quality paints and finishes. Color consultation and surface preparation included.",
      features: ["Interior & Exterior", "Color Consultation", "Surface Preparation", "Premium Paints"],
      price: "Starting at $200/room",
      duration: "1-3 days",
    },
    {
      icon: Home,
      name: "Drywall Installation & Repair",
      description: "Expert drywall solutions for perfect walls",
      fullDescription:
        "Expert drywall installation, repair, and finishing. From small holes to complete wall reconstruction with seamless results.",
      features: ["Hole Repair", "Texture Matching", "New Installation", "Seamless Finishing"],
      price: "Starting at $150",
      duration: "Same day - 2 days",
    },
    {
      icon: Hammer,
      name: "Flooring",
      description: "Complete flooring solutions for every room",
      fullDescription:
        "Complete flooring solutions including hardwood, laminate, vinyl, and tile installation. Floor refinishing and repair services available.",
      features: ["Hardwood", "Laminate", "Vinyl", "Tile Installation"],
      price: "Starting at $3/sq ft",
      duration: "2-5 days",
    },
    {
      icon: Fence,
      name: "Fencing",
      description: "Custom fence installation and repair services",
      fullDescription:
        "Custom fence installation and repair for wood, vinyl, and metal fencing. Gate installation and fence maintenance services.",
      features: ["Wood Fencing", "Vinyl Fencing", "Gate Installation", "Repairs"],
      price: "Starting at $25/linear ft",
      duration: "1-3 days",
    },
    {
      icon: DoorOpen,
      name: "Door Repair",
      description: "Door installation and repair specialists",
      fullDescription:
        "Door installation, repair, and replacement services. Interior and exterior doors, hardware installation, and weatherproofing.",
      features: ["Interior Doors", "Exterior Doors", "Hardware Install", "Weatherproofing"],
      price: "Starting at $100",
      duration: "2-4 hours",
    },
    {
      icon: Wrench,
      name: "Handyman Services",
      description: "General home repairs and maintenance",
      fullDescription:
        "General home repairs and maintenance. Fixture installation, minor plumbing, electrical work, and household troubleshooting.",
      features: ["Fixture Installation", "Minor Plumbing", "Electrical Work", "General Repairs"],
      price: "Starting at $75/hour",
      duration: "1-4 hours",
    },
    {
      icon: Grid3X3,
      name: "Tiling",
      description: "Professional tile installation services",
      fullDescription:
        "Professional tile installation for bathrooms, kitchens, and floors. Ceramic, porcelain, and natural stone tile work with expert grouting.",
      features: ["Bathroom Tiling", "Kitchen Backsplash", "Floor Tiling", "Natural Stone"],
      price: "Starting at $5/sq ft",
      duration: "2-4 days",
    },
    {
      icon: Scissors,
      name: "Carpeting",
      description: "Carpet installation and repair services",
      fullDescription:
        "Carpet installation, repair, and replacement services. Professional stretching, seaming, and carpet maintenance for all carpet types.",
      features: ["Installation", "Repair", "Stretching", "Seaming"],
      price: "Starting at $2/sq ft",
      duration: "1-2 days",
    },
    {
      icon: ChefHat,
      name: "Kitchen & Home Renovations",
      description: "Complete renovation services",
      fullDescription:
        "Complete kitchen and home renovation services. From design consultation to full remodeling with quality craftsmanship and materials.",
      features: ["Design Consultation", "Full Remodeling", "Quality Materials", "Project Management"],
      price: "Custom Quote",
      duration: "1-4 weeks",
    },
    {
      icon: Trash2,
      name: "Demolition",
      description: "Safe and efficient demolition services",
      fullDescription:
        "Safe and efficient demolition services for renovation projects. Debris removal and site preparation with proper disposal methods.",
      features: ["Safe Demolition", "Debris Removal", "Site Preparation", "Proper Disposal"],
      price: "Starting at $500",
      duration: "1-3 days",
    },
  ]

  const serviceAreas = [
    "St. Louis",
    "Clayton",
    "University City",
    "Webster Groves",
    "Kirkwood",
    "Brentwood",
    "Richmond Heights",
    "Maplewood",
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              From minor repairs to major renovations, HandyFix LLC provides comprehensive home improvement services
              with unmatched quality and professionalism.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                <CheckCircle className="text-green-500" size={16} />
                <span className="text-sm font-medium">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                <Star className="text-yellow-500" size={16} />
                <span className="text-sm font-medium">5-Star Rated</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                <Shield className="text-blue-500" size={16} />
                <span className="text-sm font-medium">Warranty Included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Header */}
                <div className="p-8 pb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-black via-gray-800 to-gray-900 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                      <service.icon className="text-white" size={32} />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Starting at</div>
                      <div className="text-lg font-bold text-black">{service.price}</div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-3 group-hover:text-gray-800 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <p className="text-sm text-gray-500 mb-6">{service.fullDescription}</p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500 flex-shrink-0" size={14} />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Duration */}
                  <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
                    <Clock size={14} />
                    <span>Duration: {service.duration}</span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-8 pb-8">
                  <button className="w-full bg-gradient-to-r from-black to-gray-800 text-white py-3 px-6 rounded-xl font-medium hover:from-gray-800 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Get Quote
                  </button>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Service Areas</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We proudly serve St. Louis and surrounding communities
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="font-medium text-gray-800">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, transparent, and professional from start to finish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Contact Us", description: "Call or message us for a free consultation" },
              { step: "2", title: "Free Estimate", description: "We assess your project and provide a detailed quote" },
              { step: "3", title: "Schedule Work", description: "We schedule the work at your convenience" },
              { step: "4", title: "Quality Completion", description: "We complete the work with attention to detail" },
            ].map((process, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold group-hover:scale-110 transition-all duration-300 shadow-lg">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=800')] opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 animate-fade-in-up delay-200">
            Don't see exactly what you're looking for? We specialize in custom home improvement projects tailored to
            your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Get Custom Quote
            </button>
            <a
              href="tel:+13147842121"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              Call: (314) 784-2121
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
