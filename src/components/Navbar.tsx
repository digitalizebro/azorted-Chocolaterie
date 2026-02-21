import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#4B2E1E]/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#D4A055]">
              azorted Chocolaterie
            </h1>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-[#F6F2EB] hover:text-[#D4A055] transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('categories')}
              className="text-[#F6F2EB] hover:text-[#D4A055] transition-colors duration-300"
            >
              Collections
            </button>
            <button
              onClick={() => scrollToSection('delivery')}
              className="text-[#F6F2EB] hover:text-[#D4A055] transition-colors duration-300"
            >
              Delivery
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-[#F6F2EB] hover:text-[#D4A055] transition-colors duration-300"
            >
              Gallery
            </button>
            <a
              href="https://wa.me/919916482090"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D4A055] text-[#4B2E1E] px-6 py-2 rounded-full font-semibold hover:bg-[#C7864B] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4A055]/50"
            >
              Order Now
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#F6F2EB] hover:text-[#D4A055] transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#4B2E1E] border-t border-[#D4A055]/20">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-[#F6F2EB] hover:text-[#D4A055] py-2 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('categories')}
              className="block w-full text-left text-[#F6F2EB] hover:text-[#D4A055] py-2 transition-colors"
            >
              Collections
            </button>
            <button
              onClick={() => scrollToSection('delivery')}
              className="block w-full text-left text-[#F6F2EB] hover:text-[#D4A055] py-2 transition-colors"
            >
              Delivery
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left text-[#F6F2EB] hover:text-[#D4A055] py-2 transition-colors"
            >
              Gallery
            </button>
            <a
              href="https://wa.me/919916482090"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-[#D4A055] text-[#4B2E1E] px-6 py-2 rounded-full font-semibold hover:bg-[#C7864B] transition-colors mt-4"
            >
              Order Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
