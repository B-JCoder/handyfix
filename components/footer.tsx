import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/images/handyfix-logo.jpg" alt="HandyFix LLC Logo" className="w-10 h-10 object-contain" />
              <span className="font-semibold text-xl">HandyFix LLC</span>
            </div>
            <p className="text-gray-300 mb-4">
              Quality, reliability, and precision workmanship for all your home improvement needs.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} />
                <span>(314) 784-2121</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} />
                <span>info@handy-fix.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} />
                <span>459 E Lockwood Ave St, Louis, MO</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/people/HandyFix-LLC/61564418571051/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 HandyFix LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
