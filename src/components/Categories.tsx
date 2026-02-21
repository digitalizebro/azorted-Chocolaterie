import { Briefcase, Heart, Baby, Gift } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Categories() {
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

  const categories = [
    {
      icon: Briefcase,
      title: 'Corporate Gifting',
      description: 'Premium chocolate boxes for your business partners and clients',
      color: 'from-[#4B2E1E] to-[#6B4E3E]',
    },
    {
      icon: Heart,
      title: 'Wedding Favors',
      description: 'Elegant chocolates to sweeten your special day',
      color: 'from-[#D4A055] to-[#C7864B]',
    },
    {
      icon: Baby,
      title: 'Baby Arrivals',
      description: 'Celebrate new beginnings with delightful treats',
      color: 'from-[#8B5E3C] to-[#A67C52]',
    },
    {
      icon: Gift,
      title: 'Customised Gifts',
      description: 'Personalized chocolate boxes for any occasion',
      color: 'from-[#5C3A29] to-[#7C5A49]',
    },
  ];

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-20 md:py-32 bg-gradient-to-b from-[#4B2E1E] to-[#5C3A29]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#F6F2EB] mb-6">
            Celebration <span className="text-[#D4A055]">Collections</span>
          </h2>
          <p className="text-lg md:text-xl text-[#F6F2EB]/80 max-w-3xl mx-auto">
            Every occasion deserves a touch of luxury. Discover our curated
            collections for life's sweetest moments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${category.color} rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4A055]/30 cursor-pointer ${
                isVisible ? 'animate-pop-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4A055]/0 to-[#D4A055]/0 group-hover:from-[#D4A055]/20 group-hover:to-[#D4A055]/10 transition-all duration-500"></div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A055]/10 rounded-full filter blur-2xl group-hover:bg-[#D4A055]/20 transition-all duration-500"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#F6F2EB] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <category.icon className="text-[#4B2E1E]" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-[#F6F2EB] mb-3 group-hover:text-[#D4A055] transition-colors duration-300">
                  {category.title}
                </h3>
                <p className="text-[#F6F2EB]/80 leading-relaxed">
                  {category.description}
                </p>

                <div className="mt-6 flex items-center text-[#D4A055] group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm font-semibold">Explore</span>
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A055] to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
