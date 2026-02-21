import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4B2E1E] text-[#F6F2EB] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A055] rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-serif font-bold text-[#D4A055] mb-4">
              azorted Chocolaterie
            </h3>
            <p className="text-[#F6F2EB]/80 mb-6 leading-relaxed">
              Handcrafted luxury chocolates made with love and passion. Perfect
              for every celebration and special moment.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/_azorted_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#D4A055]/20 hover:bg-[#D4A055] rounded-full flex items-center justify-center transition-colors duration-300 group"
              >
                <Instagram className="text-[#D4A055] group-hover:text-white transition-colors" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#D4A055] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('delivery')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  Delivery
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#D4A055] mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="text-[#D4A055] flex-shrink-0 mt-1" size={18} />
                <a
                  href="https://wa.me/919916482090"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  +91 99164 82090
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Instagram className="text-[#D4A055] flex-shrink-0 mt-1" size={18} />
                <a
                  href="https://www.instagram.com/_azorted_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F6F2EB]/80 hover:text-[#D4A055] transition-colors"
                >
                  @_azorted_
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-[#D4A055] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#F6F2EB]/80">Pan-India Delivery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#D4A055]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#F6F2EB]/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} azorted Chocolaterie. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="text-[#D4A055] hover:text-[#C7864B] transition-colors text-sm font-semibold flex items-center space-x-2"
            >
              <span>Back to Top</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
