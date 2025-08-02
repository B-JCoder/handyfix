import Image from "next/image"

export function BeforeAfterGallery() {
  const projects = [
    {
      id: 1,
      title: "Kitchen Renovation",
      description: "Complete kitchen transformation with modern finishes",
      image: "/images/before-after-1.jpg",
    },
    {
      id: 2,
      title: "Bathroom Remodel",
      description: "Luxury bathroom renovation with premium fixtures",
      image: "/images/before-after-2.jpg",
    },
    {
      id: 3,
      title: "Living Room Makeover",
      description: "Modern living space with custom built-ins",
      image: "/images/before-after-3.jpg",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Work</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the transformation we bring to homes across St. Louis. Quality craftsmanship that speaks for itself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to see more of our work?</p>
          <a
            href="tel:+13147842121"
            className="inline-flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors"
          >
            <span>Call for Portfolio</span>
          </a>
        </div>
      </div>
    </section>
  )
}
