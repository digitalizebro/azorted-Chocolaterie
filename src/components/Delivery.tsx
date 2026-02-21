import { MapPin, Package, Truck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Delivery() {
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

  const cities = [
    { name: 'Delhi', top: '30%', left: '35%', delay: '0s' },
    { name: 'Mumbai', top: '55%', left: '25%', delay: '0.2s' },
    { name: 'Bangalore', top: '70%', left: '30%', delay: '0.4s' },
    { name: 'Kolkata', top: '45%', left: '60%', delay: '0.6s' },
    { name: 'Chennai', top: '75%', left: '45%', delay: '0.8s' },
    { name: 'Hyderabad', top: '60%', left: '40%', delay: '1s' },
  ];

  return (
    <section
      id="delivery"
      ref={sectionRef}
      className="py-20 md:py-32 bg-gradient-to-b from-[#4B2E1E] to-[#5C3A29] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#D4A055] rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#F6F2EB] mb-6">
            Delivered <span className="text-[#D4A055]">Pan-India</span>
          </h2>
          <p className="text-lg md:text-xl text-[#F6F2EB]/80 max-w-3xl mx-auto">
            Freshly prepared after confirmation and delivered with care across
            the country
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`relative transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="relative h-96 bg-gradient-to-br from-[#D4A055]/20 to-[#C7864B]/20 rounded-3xl p-8 border-2 border-[#D4A055]/30">
              <div className="absolute inset-0 bg-[#4B2E1E]/50 rounded-3xl backdrop-blur-sm"></div>

              <div className="relative h-full flex items-center justify-center">
                <div className="relative w-full h-full max-w-sm">
                  {cities.map((city, index) => (
                    <div
                      key={index}
                      className={`absolute ${isVisible ? 'animate-pop-in' : 'opacity-0'}`}
                      style={{
                        top: city.top,
                        left: city.left,
                        animationDelay: city.delay,
                      }}
                    >
                      <div className="relative group cursor-pointer">
                        <div className="absolute inset-0 bg-[#D4A055] rounded-full filter blur-xl opacity-50 group-hover:opacity-100 transition-opacity animate-pulse"></div>
                        <MapPin
                          className="relative text-[#D4A055] group-hover:text-[#F6F2EB] transition-colors"
                          size={32}
                        />
                        <span className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-xs text-[#F6F2EB] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                          {city.name}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                      <div className="w-32 h-32 bg-[#D4A055]/20 rounded-full animate-ping"></div>
                      <div className="absolute inset-0 w-32 h-32 bg-[#D4A055]/40 rounded-full"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Package className="text-[#D4A055]" size={40} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`space-y-8 transition-all duration-1000 delay-300 transform ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#D4A055] to-[#C7864B] rounded-xl flex items-center justify-center shadow-lg">
                <Package className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#F6F2EB] mb-2">
                  Freshly Prepared
                </h3>
                <p className="text-[#F6F2EB]/80 leading-relaxed">
                  Every order is prepared fresh after confirmation, ensuring
                  maximum freshness and quality.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#D4A055] to-[#C7864B] rounded-xl flex items-center justify-center shadow-lg">
                <Truck className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#F6F2EB] mb-2">
                  Secure Delivery
                </h3>
                <p className="text-[#F6F2EB]/80 leading-relaxed">
                  Carefully packaged and delivered across India with love,
                  ensuring your chocolates arrive in perfect condition.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#D4A055] to-[#C7864B] rounded-xl flex items-center justify-center shadow-lg">
                <MapPin className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#F6F2EB] mb-2">
                  Pan-India Coverage
                </h3>
                <p className="text-[#F6F2EB]/80 leading-relaxed">
                  From metros to tier-2 cities, we deliver our premium
                  chocolates to every corner of India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
