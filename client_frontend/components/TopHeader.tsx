import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

const TopHeader: React.FC = () => {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Mobile: Stack vertically, centered */}
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-3 text-sm">
          
          {/* Location - Always visible */}
          <div className="flex items-center space-x-2 text-gray-600 order-1">
  <a
    href="https://www.google.com/maps/place/Emily's+Banquet+Hall+and+Event+Center/@34.0870726,-118.1764053,233m/data=!3m1!1e3!4m6!3m5!1s0x80c2c5cdafbd128d:0x2ae5e99f14b27fdf!8m2!3d34.0853041!4d-118.1783231!16s%2Fg%2F11h5ndg8hz?hl=en&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center space-x-2 hover:text-rose-600 transition-colors"
  >
    <MapPin size={16} className="text-rose-600 flex-shrink-0" />
    <span className="font-light text-center md:text-left">
      3355 N. Eastern Ave, Los Angeles, CA 90032
    </span>
  </a>
</div>


          {/* Right side: Phone + Social (flex row on md+) */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 order-3 md:order-2">
            
            {/* Phone - Always visible */}
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone size={16} className="text-rose-600 flex-shrink-0" />
              <span className="font-light">Call us:</span>
              <a
                href="tel:5624547887"
                className="font-medium text-gray-800 hover:text-rose-600 transition-colors whitespace-nowrap"
              >
                (562) 454-7887
              </a>
            </div>

            {/* Divider - Only on md+ when both phone and social are side by side */}
            <div className="hidden sm:block w-px h-5 bg-gray-300"></div>

            {/* Social Icons - Hidden on mobile, shown from sm (tablet small) */}
            <div className="hidden sm:flex items-center space-x-4">
              <a href="#facebook" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
                <Image src="/images/facebook.png" alt="Facebook" width={20} height={20} className="w-5 h-5" />
              </a>
              <a href="#instagram" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <Image src="/images/instagram.png" alt="Instagram" width={20} height={20} className="w-5 h-5" />
              </a>
              <a href="#yelp" className="hover:opacity-80 transition-opacity" aria-label="Yelp">
                <Image src="/images/yelp.png" alt="Yelp" width={20} height={20} className="w-5 h-5" />
              </a>
              <a href="#youtube" className="hover:opacity-80 transition-opacity" aria-label="YouTube">
                <Image src="/images/youtube.png" alt="YouTube" width={20} height={20} className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;