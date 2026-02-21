import { FaWhatsapp } from "react-icons/fa";
import { useState } from 'react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <>
      <a
        href="https://wa.me/919916482090"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-[#25D366] rounded-full filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>

          <div className="relative w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 animate-wiggle">
            <FaWhatsapp className="text-white" size={32} />
          </div>

          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></div>
        </div>

        {showTooltip && (
          <div className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 animate-fade-in">
            <div className="bg-white rounded-lg shadow-xl p-4 whitespace-nowrap">
              <p className="text-[#4B2E1E] font-semibold mb-1">
                Order on WhatsApp
              </p>
              <p className="text-[#8B5E3C] text-sm">+91 99164 82090</p>
              <div className="absolute right-0 top-1/2 transform translate-x-2 -translate-y-1/2">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-8 border-l-white border-b-8 border-b-transparent"></div>
              </div>
            </div>
          </div>
        )}
      </a>
    </>
  );
}
