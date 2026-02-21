import { Leaf, Shield, Clock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function About() {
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

  const features = [
    {
      icon: Leaf,
      title: '100% Vegetarian',
      description: 'Pure ingredients with no animal products',
    },
    {
      icon: Shield,
      title: 'Preservative-Free',
      description: 'No artificial preservatives or additives',
    },
    {
      icon: Clock,
      title: 'Freshly Prepared',
      description: 'Made after confirmation in small batches',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-32 bg-[#F6F2EB] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4A055]/10 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C7864B]/10 rounded-full filter blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#4B2E1E] mb-6">
              Crafted with{' '}
              <span className="text-[#D4A055]">Love & Passion</span>
            </h2>
            <p className="text-lg md:text-xl text-[#8B5E3C] mb-8 leading-relaxed">
              Handcrafted chocolates made fresh on order in small batches using
              high-quality ingredients. Each piece is a celebration of luxury,
              designed to make your special moments unforgettable.
            </p>
            <p className="text-base md:text-lg text-[#8B5E3C] leading-relaxed">
              Perfect for gifting and special occasions, our chocolates are a
              rich indulgence that melts in your mouth, leaving you craving for
              more.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 transform ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                    isVisible ? 'animate-pop-in' : ''
                  }`}
                  style={{ animationDelay: `${(index + 1) * 200}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#D4A055] to-[#C7864B] rounded-xl flex items-center justify-center shadow-lg">
                        <feature.icon className="text-white" size={28} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#4B2E1E] mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-[#8B5E3C]">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
