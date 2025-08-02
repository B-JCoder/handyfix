"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const scrollToSection = (sectionId: string) => {
    if (pathname !== "/") {
      // If not on home page, navigate to home page with hash
      router.push(`/#${sectionId}`)
    } else {
      // If on home page, scroll to section
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setIsOpen(false)
  }

  const handleAboutClick = () => {
    if (pathname !== "/") {
      router.push("/#about")
    } else {
      const element = document.getElementById("about")
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <img
                src="/images/handyfix-logo.jpg"
                alt="HandyFix LLC Logo"
                className="w-10 h-10 object-contain transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent">
              HandyFix LLC
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link
              href="/"
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </Link>
            <button
              onClick={handleAboutClick}
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">About</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </button>
            <Link
              href="/services"
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">Services</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </Link>
            <button
              onClick={() => scrollToSection("gallery")}
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">Gallery</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">Reviews</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="relative text-gray-700 hover:text-black transition-all duration-300 font-medium text-sm lg:text-base group px-3 py-2"
            >
              <span className="relative z-10">Contact</span>
              <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            </button>
            <a
              href="tel:+13147842121"
              className="bg-gradient-to-r from-black to-gray-800 text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:from-gray-800 hover:to-black transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm lg:text-base"
            >
              <Phone size={14} />
              <span className="font-medium">Call Now</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50 animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <button
                onClick={handleAboutClick}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
              >
                About
              </button>
              <Link
                href="/services"
                className="block px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <button
                onClick={() => scrollToSection("gallery")}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium text-base"
              >
                Contact
              </button>
              <a
                href="tel:+13147842121"
                className="block px-4 py-3 text-black font-semibold hover:bg-gray-50 rounded-lg transition-colors text-base"
                onClick={() => setIsOpen(false)}
              >
                📞 Call Now: (314) 784-2121
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
