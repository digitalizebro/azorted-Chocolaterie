import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function ProductExperience() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollY(scrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-br from-[#F6F2EB] via-[#F0E8DC] to-[#F6F2EB] overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          transform: `translateY(${scrollY * 100}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#D4A055] rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C7864B] rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`relative transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
            style={{
              transform: `translateY(${scrollY * -50}px)`,
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4A055] to-[#C7864B] rounded-3xl transform rotate-6 opacity-20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-[#4B2E1E] to-[#5C3A29] rounded-3xl p-12 shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A055]/20 rounded-full filter blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C7864B]/20 rounded-full filter blur-2xl"></div>

                <Sparkles
                  className="text-[#D4A055] mb-6 animate-pulse"
                  size={48}
                />
                <h3 className="text-3xl font-serif font-bold text-[#F6F2EB] mb-4">
                  The Perfect Bite
                </h3>
                <p className="text-[#F6F2EB]/90 text-lg leading-relaxed">
                  Each chocolate is a masterpiece, carefully crafted to deliver
                  an unforgettable taste experience. From the first bite to the
                  last, savor the rich, smooth texture that melts perfectly on
                  your tongue.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 transform ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
            style={{
              transform: `translateY(${scrollY * 30}px)`,
            }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#4B2E1E] mb-6 leading-tight">
              Every bite melts in your mouth and feels like{' '}
              <span className="text-[#D4A055]">pure luxury</span>
            </h2>
            <p className="text-lg md:text-xl text-[#8B5E3C] mb-8 leading-relaxed">
              We use only the finest ingredients sourced from around the world.
              Our master chocolatiers blend traditional techniques with
              innovative flavors to create something truly extraordinary.
            </p>
            <div className="space-y-4">
              {[
                'Small batch fresh preparation',
                'Perfect for gifting & special occasions',
                'Rich flavor that melts in your mouth',
              ].map((point, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 animate-fade-in"
                  style={{ animationDelay: `${(index + 1) * 200}ms` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-[#D4A055] rounded-full flex items-center justify-center mt-1">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-[#4B2E1E] text-lg">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
