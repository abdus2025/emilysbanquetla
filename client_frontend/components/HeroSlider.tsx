'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface Slide {
  id: number;
  badge: string;
  title: string;
  discount: string;
  subtitle: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    badge: "Emily's Banquet Hall and Event Center",
    title: "Just Dial and Book Your Service Now! ",
    discount: "50% off",
    subtitle: "(562) 454-7887",
    image: "/images/banner1.jpg"
  },
  {
    id: 2,
    badge: "Emily's Banquet Hall and Event Center",
    title: "Just Dial and Book Your Service Now! ",
    discount: "40% off",
    subtitle: "(562) 454-7887",
    image: "/images/banner2.jpg"
  },
  {
    id: 3,
    badge: "Emily's Banquet Hall and Event Center",
    title: "Just Dial and Book Your Service Now! ",
    discount: "60% off",
    subtitle: "(562) 454-7887",
    image: "/images/banner3.jpg"
  }
];

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div className="relative overflow-hidden md:min-h-screen">
      {/* Full Background Image */}
      <div className="absolute inset-0">
        <div 
          className={`absolute inset-0 transition-opacity duration-700 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
        >
          <Image
            src={slides[currentSlide].image}
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
        </div>
      </div>

     
      {/* Content */}
      <div className="relative z-10 md:min-h-screen flex items-center">
        <div className="w-full px-4 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              {/* Badge */}
              <div 
                className={`transition-all duration-700 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
                style={{ transitionDelay: '0ms' }}
              >
                <div className="inline-flex items-center space-x-2 text-rose-300 mb-6">
                  <div className="flex space-x-1">
                    <div className="w-6 h-6 border border-rose-300 rounded-full"></div>
                    <div className="w-6 h-6 border border-rose-300 rounded-full -ml-3"></div>
                  </div>
                  <span className="text-xs lg:text-xl tracking-widest uppercase font-light">
                    {slides[currentSlide].badge}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 
                className={`text-3xl lg:text-6xl font-light leading-tight text-white mb-8 transition-all duration-700 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  transitionDelay: '100ms'
                }}
              >
                {slides[currentSlide].title}
              </h2>

              {/* Discount */}
              <div 
                className={`flex items-baseline space-x-3 mb-8 transition-all duration-700 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <span className="text-3xl lg:text-4xl font-bold text-rose-400">
                  {slides[currentSlide].subtitle}
                </span>
               
              </div>

            
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Slide Indicators */}
            <div className="flex items-center space-x-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="group relative"
              >
                <span className={`text-sm transition-colors ${index === currentSlide ? 'text-white font-medium' : 'text-white/60 hover:text-white/80'}`}>
                  {String(index + 1).padStart(2, '0')}.
                </span>
                {index === currentSlide && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white"></div>
                )}
              </button>
            ))}
          </div>

          {/* Arrow Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrev}
              className="p-3 text-white hover:text-rose-300 transition-colors disabled:opacity-30 flex items-center bg-white/10 backdrop-blur-sm rounded cursor-pointer"
              disabled={isAnimating}
            >
              <ChevronLeft size={20} />
              <span className="text-xs ml-1 hidden sm:inline">PREV</span>
            </button>
            
            <div className="w-px h-8 bg-white/30"></div>
            
            <button
              onClick={handleNext}
              className="p-3 text-white hover:text-rose-300 transition-colors disabled:opacity-30 flex items-center bg-white/10 backdrop-blur-sm rounded cursor-pointer"
              disabled={isAnimating}
            >
              <span className="text-xs mr-1 hidden sm:inline">NEXT</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
      </div>

      <style jsx>{`
        @keyframes float-petal {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(20px, -30px) rotate(90deg);
          }
          50% {
            transform: translate(-20px, -60px) rotate(180deg);
          }
          75% {
            transform: translate(30px, -90px) rotate(270deg);
          }
        }
        
        .animate-float-petal {
          animation: float-petal linear infinite;
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;