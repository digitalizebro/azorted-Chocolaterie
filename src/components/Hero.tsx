import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Luxury Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-[#F6F2EB] mb-6 leading-tight">
            Rich. Smooth.
            <br />
            <span className="text-[#D4A055]">Indulgent.</span>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <p className="text-xl md:text-2xl lg:text-3xl text-[#F6F2EB]/90 mb-4 font-light">
            Every celebration deserves chocolate.
          </p>

          <p className="text-base md:text-lg text-[#D4A055] mb-10 font-light">
            Corporate • Weddings • Baby Arrivals • Customised & Delivered Pan-India
          </p>

          <a
            href="https://wa.me/919916482090"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#D4A055] text-[#4B2E1E] px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#C7864B] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4A055]/40"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}