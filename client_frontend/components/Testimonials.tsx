"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  image: string;
  text: string;
}

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Milena Purcle",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
      text: "I had the best wedding I have ever seen. Everything was very beautiful: the flowers, the accessories, the decorations. Also everyone was affected with my amazing dress. Thank you so much!"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
      text: "Emily's Banquet Hall exceeded all our expectations! The staff was incredibly professional, the venue was stunning, and every detail was perfect. Our guests are still talking about how magical our wedding was!"
    },
    {
      id: 3,
      name: "Michael Chen",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
      text: "From the initial consultation to the big day, the team at Emily's was absolutely phenomenal. They made our corporate event run smoothly and impressed all our clients. Highly recommend!"
    }
  ];

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  return (
    <section className="relative py-5 px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 opacity-10 animate-float pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="#EC4899" strokeWidth="2"/>
          <circle cx="50" cy="50" r="30" stroke="#F472B6" strokeWidth="2"/>
        </svg>
      </div>

      <div className="absolute bottom-10 right-10 opacity-10 animate-float-delayed pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" stroke="#A855F7" strokeWidth="2"/>
          <circle cx="60" cy="60" r="35" stroke="#C084FC" strokeWidth="2"/>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-pink-400 text-sm tracking-widest uppercase">They</span>
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="opacity-60">
              <circle cx="15" cy="15" r="12" stroke="#EC4899" strokeWidth="1.5"/>
              <circle cx="15" cy="15" r="8" stroke="#F472B6" strokeWidth="1.5"/>
            </svg>
            <span className="text-pink-400 text-sm tracking-widest uppercase">Say</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800">
            Testimonials
          </h2>
        </div>

        {/* Testimonial Content */}
        <div className="relative">
          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 lg:-translate-x-16 z-10 group"
            aria-label="Previous testimonial"
          >
            <div className="flex items-center gap-2 text-gray-400 hover:text-pink-600 transition-colors">
              <ChevronLeft className="w-6 h-6" />
              <span className="text-sm font-medium tracking-wider">PREV</span>
            </div>
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 lg:translate-x-16 z-10 group"
            aria-label="Next testimonial"
          >
            <div className="flex items-center gap-2 text-gray-400 hover:text-pink-600 transition-colors">
              <span className="text-sm font-medium tracking-wider">NEXT</span>
              <ChevronRight className="w-6 h-6" />
            </div>
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-3xl shadow-xl p-12 md:p-16 relative overflow-hidden">
            {/* Decorative Quote Background */}
            <div className="absolute top-8 right-8 opacity-5">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <path d="M20 60C20 35 35 20 60 20V35C42.5 35 35 42.5 35 60H55V100H20V60Z" fill="currentColor"/>
                <path d="M70 60C70 35 85 20 110 20V35C92.5 35 85 42.5 85 60H105V100H70V60Z" fill="currentColor"/>
              </svg>
            </div>

            <div className="relative">
              {/* Profile Section */}
              <div className="flex flex-col items-center mb-8">
                {/* Decorative Flourish Left */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <svg width="80" height="40" viewBox="0 0 80 40" fill="none" className="opacity-60">
                    <path d="M 0 20 Q 20 10 40 20" stroke="#D1D5DB" strokeWidth="1.5" fill="none"/>
                    <circle cx="45" cy="20" r="2" fill="#D1D5DB"/>
                    <circle cx="50" cy="20" r="2" fill="#D1D5DB"/>
                    <circle cx="55" cy="20" r="2" fill="#D1D5DB"/>
                  </svg>

                  {/* Profile Image with decorative ring */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 blur-md opacity-30 animate-pulse-slow"></div>
                    <Image
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="relative w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                      width={96}
                      height={96}
                      unoptimized
                    />
                  </div>

                  {/* Decorative Flourish Right */}
                  <svg width="80" height="40" viewBox="0 0 80 40" fill="none" className="opacity-60">
                    <circle cx="25" cy="20" r="2" fill="#D1D5DB"/>
                    <circle cx="30" cy="20" r="2" fill="#D1D5DB"/>
                    <circle cx="35" cy="20" r="2" fill="#D1D5DB"/>
                    <path d="M 40 20 Q 60 10 80 20" stroke="#D1D5DB" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>

                {/* Name */}
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                  {testimonials[currentIndex].name}
                </h3>
              </div>

              {/* Testimonial Text */}
              <div className="text-center">
                <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
                  {testimonials[currentIndex].text}
                </p>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-4 mt-12">
            {testimonials.map((_, index) => (
              <React.Fragment key={index}>
                <button
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 ${
                    currentIndex === index
                      ? 'text-2xl font-bold text-gray-800'
                      : 'text-lg text-gray-300 hover:text-gray-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  {String(index + 1).padStart(2, '0')}.
                </button>
                {index < testimonials.length - 1 && (
                  <span className="text-gray-300">-</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 6s ease-in-out 2s infinite;
        }

        .animate-pulse-slow {
          animation: pulseSlow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;