"use client";

import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface Service {
  id: number;
  title: string;
  image: string;
  description: string;
}

const ServicesSection: React.FC = () => {
  const [showAll, setShowAll] = useState<boolean>(false);

  const services: Service[] = [
    {
      id: 1,
      title: "Wedding Ceremonies",
      image: "/images/4.jpg",
      description: "Create unforgettable memories with our elegant wedding packages"
    },
    {
      id: 2,
      title: "Corporate Events",
      image: "/images/banner.jpg",
      description: "Professional venue for conferences, meetings, and business celebrations"
    },
    {
      id: 3,
      title: "Birthday Parties",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80",
      description: "Celebrate life's milestones in style with our party packages"
    },
    {
      id: 4,
      title: "QUINCE PARTY",
      image: "/images/6.jpeg",
      description: "Honor this special tradition with elegance and beauty"
    },
    {
      id: 5,
      title: "Anniversary Celebrations",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
      description: "Celebrate years of love in our romantic venue"
    },
    {
      id: 6,
      title: "Baby Showers",
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&q=80",
      description: "Welcome new life with joy in our beautiful space"
    },
    {
      id: 7,
      title: "Graduation Parties",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
      description: "Celebrate academic achievements in style"
    },
    {
      id: 8,
      title: "Holiday Events",
      image: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1200&q=80",
      description: "Create magical holiday memories with loved ones"
    }
  ];

  const displayedServices = showAll ? services : services.slice(0, 4);

  const getShapeStyle = (position: number) => {
    return "path('M 50% 0% C 30% 0%, 15% 5%, 5% 15% C 0% 25%, 0% 35%, 5% 45% C 10% 50%, 15% 52%, 20% 50% C 15% 60%, 10% 70%, 15% 80% C 20% 90%, 30% 95%, 40% 98% C 45% 100%, 50% 100%, 55% 100% C 60% 98%, 70% 95%, 80% 85% C 90% 75%, 95% 65%, 90% 55% C 85% 52%, 80% 50%, 75% 48% C 80% 45%, 85% 40%, 90% 30% C 95% 20%, 90% 10%, 80% 5% C 70% 0%, 60% 0%, 50% 0%')";
  };

  return (
    <section className="relative flex items-center justify-center px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 opacity-10 animate-float pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <path d="M60 10 L70 50 L110 60 L70 70 L60 110 L50 70 L10 60 L50 50 Z" stroke="#EC4899" strokeWidth="2" fill="none"/>
        </svg>
      </div>

      <div className="absolute bottom-20 right-10 opacity-10 animate-float-delayed pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="#A855F7" strokeWidth="2"/>
          <circle cx="50" cy="50" r="25" stroke="#C084FC" strokeWidth="2"/>
        </svg>
      </div>

      <div className="max-w-[1800px] mx-auto w-full py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-pink-600" />
            <span className="text-pink-600 font-semibold text-sm tracking-wider">OUR SERVICES</span>
            <Sparkles className="w-4 h-4 text-pink-600" />
          </div>
          
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we provide the perfect venue for every special occasion
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {displayedServices.map((service, index) => (
            <div
              key={service.id}
              className="group relative"
              style={{
                animation: `slideUp 0.8s ease-out ${index * 0.15}s both`
              }}
            >
              {/* Decorative Shape Background */}
              <div className="absolute inset-0 transform group-hover:scale-105 transition-transform duration-500">
                <svg viewBox="0 0 300 350" className="w-full h-full opacity-15">
                  <defs>
                    <linearGradient id={`grad-${service.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EC4899"/>
                      <stop offset="50%" stopColor="#A855F7"/>
                      <stop offset="100%" stopColor="#3B82F6"/>
                    </linearGradient>
                  </defs>
                  <ellipse cx="150" cy="175" rx="140" ry="165" fill={`url(#grad-${service.id})`}/>
                </svg>
              </div>

              {/* Image with Unique Clip Path */}
              <div 
                className="relative overflow-hidden shadow-2xl transform group-hover:scale-105 transition-all duration-500 cursor-pointer"
                style={{
                  clipPath: getShapeStyle(index),
                  height: "400px"
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                  <h3 className="text-white text-xl font-semibold mb-2 transform transition-transform duration-300 group-hover:-translate-y-2">
                    {service.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {service.description}
                  </p>
                
                </div>
              </div>

              {/* Decorative Corner Elements */}
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-4 border-r-4 border-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-4 border-l-4 border-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* View More / View Less Button */}
        {services.length > 4 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center bg-rose-600 hover:bg-rose-700 cursor-pointer text-white px-12 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:from-pink-600 hover:to-purple-700 group"
            >
              <span>{showAll ? 'View Less' : 'View More Services'}</span>
              <ArrowRight className={`w-5 h-5 transition-transform ${showAll ? 'rotate-90' : ''} group-hover:translate-x-1`} />
            </button>
          </div>
        )}

      </div>

      <style jsx>{`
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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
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
      `}</style>
    </section>
  );
};

export default ServicesSection;