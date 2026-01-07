"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Category {
  id: number;
  title: string;
  image: string;
  backImage: string;
  description: string;
}

const WeddingCategories: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);

  const categories: Category[] = [
    {
      id: 1,
      title: 'ANNIVERSARY',
      image: '/images/1.jpg',
      backImage: '/images/1.jpg',
      description: 'Elegant accessories to complement your perfect day'
    },
    {
      id: 2,
      title: 'PARTY BUS LIMO',
      image: '/images/2.jpg',
      backImage: '/images/2.jpg',
      description: 'Stunning gowns for your unforgettable moment'
    },
    {
      id: 3,
      title: 'WEDDING',
      image: '/images/10.jpg',
      backImage: '/images/10.jpg',
      description: 'Beautiful decorations to transform your venue'
    },
    {
      id: 4,
      title: 'QUINCE PARTY',
      image: '/images/3.jpeg',
      backImage: '/images/3.jpeg',
      description: 'Sophisticated suits for the modern groom'
    }
  ];

  const itemsPerPage: number = 4;
  const totalSlides: number = Math.ceil(categories.length / itemsPerPage);

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = prev + 1;
        // Reset to 0 when reaching the end instead of showing blank slide
        return nextSlide >= totalSlides ? 0 : nextSlide;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, totalSlides]);

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlay(false);
  };

  const prevSlide = (): void => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number): void => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 py-12 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      {/* Top Left Flowers */}
      <div className="absolute top-10 left-0 opacity-20 animate-float pointer-events-none">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <circle cx="80" cy="80" r="30" fill="#F472B6"/>
          <circle cx="50" cy="100" r="25" fill="#EC4899"/>
          <circle cx="110" cy="100" r="25" fill="#F9A8D4"/>
          <circle cx="80" cy="120" r="28" fill="#FBD5E5"/>
        </svg>
      </div>

      {/* Top Right Flowers */}
      <div className="absolute top-20 right-0 opacity-20 animate-float-delayed pointer-events-none">
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
          <circle cx="100" cy="70" r="28" fill="#C084FC"/>
          <circle cx="130" cy="90" r="24" fill="#A855F7"/>
          <circle cx="100" cy="110" r="26" fill="#E9D5FF"/>
        </svg>
      </div>

      {/* Left Side Decorative Leaves */}
      <div className="absolute left-4 top-1/3 opacity-15 animate-sway pointer-events-none">
        <svg width="100" height="150" viewBox="0 0 100 150" fill="none">
          <ellipse cx="50" cy="40" rx="25" ry="35" fill="#86EFAC" transform="rotate(-20 50 40)"/>
          <ellipse cx="40" cy="80" rx="22" ry="32" fill="#4ADE80" transform="rotate(-15 40 80)"/>
          <ellipse cx="55" cy="115" rx="20" ry="30" fill="#86EFAC" transform="rotate(-25 55 115)"/>
        </svg>
      </div>

      {/* Right Side Decorative Leaves */}
      <div className="absolute right-4 top-1/2 opacity-15 animate-sway-delayed pointer-events-none">
        <svg width="100" height="150" viewBox="0 0 100 150" fill="none">
          <ellipse cx="50" cy="40" rx="25" ry="35" fill="#86EFAC" transform="rotate(20 50 40)"/>
          <ellipse cx="60" cy="80" rx="22" ry="32" fill="#4ADE80" transform="rotate(15 60 80)"/>
          <ellipse cx="45" cy="115" rx="20" ry="30" fill="#86EFAC" transform="rotate(25 45 115)"/>
        </svg>
      </div>

      {/* Bottom Left Roses */}
      <div className="absolute bottom-20 left-10 opacity-25 animate-pulse-slow pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="15" fill="#FB7185"/>
          <circle cx="45" cy="50" r="12" fill="#F43F5E"/>
          <circle cx="75" cy="50" r="12" fill="#FDA4AF"/>
          <circle cx="60" cy="75" r="13" fill="#FCA5A5"/>
        </svg>
      </div>

      {/* Bottom Right Petals */}
      <div className="absolute bottom-32 right-8 opacity-20 animate-float pointer-events-none">
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <ellipse cx="70" cy="50" rx="18" ry="25" fill="#FDE68A" transform="rotate(0 70 50)"/>
          <ellipse cx="90" cy="70" rx="18" ry="25" fill="#FCD34D" transform="rotate(72 90 70)"/>
          <ellipse cx="80" cy="95" rx="18" ry="25" fill="#FDE68A" transform="rotate(144 80 95)"/>
          <ellipse cx="50" cy="95" rx="18" ry="25" fill="#FBBF24" transform="rotate(216 50 95)"/>
          <ellipse cx="40" cy="70" rx="18" ry="25" fill="#FDE68A" transform="rotate(288 40 70)"/>
          <circle cx="65" cy="72" r="12" fill="#F59E0B"/>
        </svg>
      </div>

      {/* Sparkles/Stars */}
      <div className="absolute top-1/4 left-1/4 opacity-30 animate-twinkle pointer-events-none">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M15 0L17 13L30 15L17 17L15 30L13 17L0 15L13 13L15 0Z" fill="#FDE047"/>
        </svg>
      </div>

      <div className="absolute top-1/3 right-1/4 opacity-25 animate-twinkle-delayed pointer-events-none">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
          <path d="M12.5 0L14 10.5L25 12.5L14 14L12.5 25L11 14L0 12.5L11 10.5L12.5 0Z" fill="#A78BFA"/>
        </svg>
      </div>

      <div className="absolute bottom-1/4 left-1/3 opacity-20 animate-twinkle pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 0L11 9L20 10L11 11L10 20L9 11L0 10L9 9L10 0Z" fill="#FCA5A5"/>
        </svg>
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h3 className="text-sm text-3xl md:text-4xl font-serif text-gray-800 mb-4">
            At Emily's Banquet Hall and Event Center, we act as your:
          </h3>
          <p className="text-gray-600 text-lg">Discover your perfect wedding essentials</p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-purple-600 group-hover:text-pink-600 transition-colors" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-purple-600 group-hover:text-pink-600 transition-colors" />
          </button>

          {/* Categories Slider */}
          <div className="overflow-hidden rounded-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className="group perspective"
                  style={{
                    animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="relative h-[600px] transition-transform duration-700 preserve-3d group-hover:rotate-y-180">
                    {/* Front Side */}
                    <div className="absolute inset-0 backface-hidden overflow-hidden">
                      <div className="relative h-full w-full">
                        <Image
                          src={category.image}
                          alt={category.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          width={400}
                          height={600}
                          unoptimized
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        
                        {/* Ring Icon */}
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-70 transition-all duration-300 group-hover:scale-110 group-hover:opacity-90">
                          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-white">
                            <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="2"/>
                            <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
                          </svg>
                        </div>
                        
                        {/* Title */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
                          <h3 className="text-white text-xl font-medium tracking-widest mb-2 transform transition-transform duration-300 group-hover:-translate-y-1">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Back Side */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 overflow-hidden">
                      <div className="relative h-full w-full">
                        <Image
                          src={category.backImage}
                          alt={`${category.title} back`}
                          className="h-full w-full object-cover"
                          width={400}
                          height={600}
                          unoptimized
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/95 via-pink-800/80 to-transparent"></div>
                        
                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
                          <h3 className="text-2xl font-semibold mb-4 text-center tracking-wide">
                            {category.title}
                          </h3>
                          <p className="text-center text-sm mb-8 opacity-95 leading-relaxed max-w-xs">
                            {category.description}
                          </p>
                          <button className="bg-white cursor-pointer text-purple-900 px-10 py-3 rounded-full font-semibold hover:bg-pink-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                            Explore
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }

        .preserve-3d {
          transform-style: preserve-3d;
        }

        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .rotate-y-180 {
          transform: rotateY(180deg);
        }

        .group:hover .group-hover\\:rotate-y-180 {
          transform: rotateY(180deg);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fadeIn 1s ease-out 0.8s both;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 6s ease-in-out 2s infinite;
        }

        @keyframes sway {
          0%, 100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        .animate-sway {
          animation: sway 4s ease-in-out infinite;
        }

        .animate-sway-delayed {
          animation: sway 4s ease-in-out 1s infinite;
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 0.35;
            transform: scale(1.05);
          }
        }

        .animate-pulse-slow {
          animation: pulseSlow 3s ease-in-out infinite;
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1) rotate(0deg);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.2) rotate(180deg);
          }
        }

        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }

        .animate-twinkle-delayed {
          animation: twinkle 2s ease-in-out 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default WeddingCategories;