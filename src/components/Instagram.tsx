import { Instagram as InstagramIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Instagram() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const images = [
    "https://images.unsplash.com/photo-1606312619070-d48b4c652a52",
    "https://images.unsplash.com/photo-1511381939415-e44015466834",
    "https://images.unsplash.com/photo-1549007994-cb92caebd54b",
    "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
  ];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-20 md:py-32 bg-[#F6F2EB] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A055]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C7864B]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="flex items-center justify-center mb-6">
            <InstagramIcon className="text-[#D4A055] mr-3" size={48} />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#4B2E1E]">
              Follow Our <span className="text-[#D4A055]">Journey</span>
            </h2>
          </div>

          <p className="text-lg md:text-xl text-[#8B5E3C] mb-6 max-w-3xl mx-auto">
            Get inspired by our latest creations and customer celebrations
          </p>

          <a
            href="https://www.instagram.com/_azorted_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-[#D4A055] hover:text-[#C7864B] transition-colors font-semibold text-lg"
          >
            <span>@_azorted_</span>
          </a>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <a
              key={index}
              href="https://www.instagram.com/_azorted_/"
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square rounded-xl overflow-hidden shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4A055]/30 ${
                isVisible ? 'animate-pop-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={`${image}?auto=format&fit=crop&w=600&q=80`}
                alt="Chocolate Creation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstagramIcon className="text-white" size={40} />
              </div>
            </a>
          ))}
        </div>

        {/* Follow Button */}
        <div
          className={`text-center mt-12 transition-all duration-1000 delay-500 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <a
            href="https://www.instagram.com/_azorted_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#D4A055] to-[#C7864B] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-[#D4A055]/50 transition-all duration-300 hover:scale-105"
          >
            <InstagramIcon size={24} />
            <span>Follow Us on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}