import { FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef, useState } from 'react';

export default function FinalCTA() {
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

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-br from-[#4B2E1E] via-[#5C3A29] to-[#4B2E1E] overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4A055] rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C7864B] rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="absolute inset-0 opacity-5">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#D4A055] rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="inline-block mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-[#D4A055] rounded-full filter blur-2xl animate-pulse"></div>
              <div className="relative bg-[#D4A055]/20 backdrop-blur-sm border-2 border-[#D4A055] rounded-full px-6 py-2">
                <p className="text-[#D4A055] font-semibold">Limited Availability</p>
              </div>
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-[#F6F2EB] mb-6 leading-tight">
            Don't wait till
            <br />
            <span className="text-[#D4A055]">it's sold out.</span>
          </h2>

          <p className="text-xl md:text-2xl text-[#F6F2EB]/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Message now on WhatsApp to book your box today and experience the
            luxury of handcrafted chocolates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://wa.me/919916482090"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-[#D4A055] to-[#C7864B] text-white px-10 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#D4A055]/50 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#C7864B] to-[#D4A055] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <FaWhatsapp className="relative z-10" size={28} />
              <span className="relative z-10">Order on WhatsApp</span>
            </a>

            <div className="flex items-center space-x-3">
              <div className="h-px w-8 bg-[#D4A055]"></div>
              <a
                href="https://wa.me/919916482090"
                className="text-[#D4A055] text-xl font-semibold hover:text-[#C7864B] transition-colors"
              >
                +91 99164 82090
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
