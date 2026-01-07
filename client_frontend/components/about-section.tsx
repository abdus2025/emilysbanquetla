"use client";
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
const AboutSection: React.FC = () => {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* Top Left - Chandelier */}
        <div className="absolute top-10 left-10 opacity-15 animate-float">
          <svg width="120" height="150" viewBox="0 0 120 150" fill="none">
            {/* Chandelier chain */}
            <rect x="58" y="0" width="4" height="30" fill="#D4AF37"/>
            {/* Chandelier body */}
            <ellipse cx="60" cy="45" rx="40" ry="15" fill="#D4AF37" opacity="0.6"/>
            {/* Candles */}
            <rect x="30" y="40" width="8" height="25" rx="4" fill="#FCD34D"/>
            <rect x="56" y="40" width="8" height="25" rx="4" fill="#FCD34D"/>
            <rect x="82" y="40" width="8" height="25" rx="4" fill="#FCD34D"/>
            {/* Flames */}
            <ellipse cx="34" cy="35" rx="4" ry="6" fill="#FB923C"/>
            <ellipse cx="60" cy="35" rx="4" ry="6" fill="#FB923C"/>
            <ellipse cx="86" cy="35" rx="4" ry="6" fill="#FB923C"/>
            {/* Crystal drops */}
            <circle cx="34" cy="70" r="3" fill="#60A5FA"/>
            <circle cx="60" cy="75" r="3" fill="#60A5FA"/>
            <circle cx="86" cy="70" r="3" fill="#60A5FA"/>
          </svg>
        </div>

        {/* Top Right - Wine Glass */}
        <div className="absolute top-20 right-10 opacity-15 animate-float-delayed">
          <svg width="80" height="120" viewBox="0 0 80 120" fill="none">
            {/* Glass bowl */}
            <path d="M 20 20 Q 20 50 40 70 Q 60 50 60 20 Z" fill="#EC4899" opacity="0.3"/>
            {/* Wine */}
            <path d="M 22 35 Q 22 50 40 65 Q 58 50 58 35 Z" fill="#DC2626" opacity="0.4"/>
            {/* Stem */}
            <rect x="38" y="70" width="4" height="35" fill="#9CA3AF"/>
            {/* Base */}
            <ellipse cx="40" cy="108" rx="18" ry="5" fill="#9CA3AF"/>
          </svg>
        </div>

        {/* Left Side - Dining Table */}
        <div className="absolute left-4 top-1/3 opacity-12 animate-sway">
          <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
            {/* Table top */}
            <ellipse cx="60" cy="40" rx="55" ry="12" fill="#8B4513"/>
            {/* Table cloth */}
            <rect x="10" y="35" width="100" height="25" fill="#FECACA" opacity="0.6" rx="2"/>
            {/* Table legs */}
            <rect x="20" y="60" width="8" height="35" fill="#654321"/>
            <rect x="92" y="60" width="8" height="35" fill="#654321"/>
          </svg>
        </div>

        {/* Right Side - Cake */}
        <div className="absolute right-8 top-1/2 opacity-15 animate-sway-delayed">
          <svg width="100" height="120" viewBox="0 0 100 120" fill="none">
            {/* Bottom tier */}
            <rect x="10" y="80" width="80" height="30" rx="4" fill="#FDE68A"/>
            <rect x="10" y="80" width="80" height="8" fill="#FCD34D"/>
            {/* Middle tier */}
            <rect x="20" y="55" width="60" height="25" rx="4" fill="#FDE68A"/>
            <rect x="20" y="55" width="60" height="6" fill="#FCD34D"/>
            {/* Top tier */}
            <rect x="30" y="35" width="40" height="20" rx="4" fill="#FDE68A"/>
            <rect x="30" y="35" width="40" height="5" fill="#FCD34D"/>
            {/* Decorations */}
            <circle cx="50" cy="25" r="5" fill="#FB7185"/>
            <circle cx="50" cy="20" r="3" fill="#FB7185"/>
          </svg>
        </div>

        {/* Bottom Left - Plate with utensils */}
        <div className="absolute bottom-20 left-10 opacity-20 animate-pulse-slow">
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            {/* Plate */}
            <circle cx="50" cy="50" r="35" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="2"/>
            <circle cx="50" cy="50" r="28" fill="#FFFFFF"/>
            {/* Fork */}
            <rect x="20" y="45" width="3" height="30" fill="#9CA3AF"/>
            <rect x="17" y="42" width="2" height="8" fill="#9CA3AF"/>
            <rect x="21" y="42" width="2" height="8" fill="#9CA3AF"/>
            <rect x="25" y="42" width="2" height="8" fill="#9CA3AF"/>
            {/* Knife */}
            <rect x="77" y="45" width="3" height="30" fill="#9CA3AF"/>
            <path d="M 76 42 L 81 42 L 78.5 48 Z" fill="#C0C0C0"/>
          </svg>
        </div>

        {/* Bottom Right - Champagne Glasses */}
        <div className="absolute bottom-32 right-8 opacity-18 animate-float">
          <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
            {/* Left glass */}
            <path d="M 25 20 Q 25 40 35 55 Q 45 40 45 20 Z" fill="#FCD34D" opacity="0.3"/>
            <path d="M 27 30 Q 27 42 35 52 Q 43 42 43 30 Z" fill="#FDE68A" opacity="0.5"/>
            <rect x="33" y="55" width="4" height="25" fill="#9CA3AF"/>
            <ellipse cx="35" cy="82" rx="12" ry="4" fill="#9CA3AF"/>
            {/* Right glass */}
            <path d="M 75 20 Q 75 40 85 55 Q 95 40 95 20 Z" fill="#FCD34D" opacity="0.3"/>
            <path d="M 77 30 Q 77 42 85 52 Q 93 42 93 30 Z" fill="#FDE68A" opacity="0.5"/>
            <rect x="83" y="55" width="4" height="25" fill="#9CA3AF"/>
            <ellipse cx="85" cy="82" rx="12" ry="4" fill="#9CA3AF"/>
            {/* Bubbles */}
            <circle cx="80" cy="45" r="2" fill="#FDE68A" opacity="0.6"/>
            <circle cx="38" cy="40" r="2" fill="#FDE68A" opacity="0.6"/>
          </svg>
        </div>

        {/* Floating Balloons */}
        <div className="absolute top-1/4 right-1/4 opacity-20 animate-float">
          <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
            <ellipse cx="25" cy="30" rx="15" ry="20" fill="#FB7185"/>
            <path d="M 25 50 Q 22 65 20 75" stroke="#FB7185" strokeWidth="1" fill="none"/>
            <ellipse cx="55" cy="25" rx="15" ry="20" fill="#A78BFA"/>
            <path d="M 55 45 Q 52 60 50 70" stroke="#A78BFA" strokeWidth="1" fill="none"/>
          </svg>
        </div>

        {/* Confetti */}
        <div className="absolute top-1/3 left-1/4 opacity-25 animate-twinkle">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <rect x="10" y="10" width="8" height="12" fill="#FB7185" transform="rotate(25 14 16)"/>
            <rect x="35" y="15" width="8" height="12" fill="#FCD34D" transform="rotate(-15 39 21)"/>
            <rect x="20" y="35" width="8" height="12" fill="#A78BFA" transform="rotate(45 24 41)"/>
            <rect x="45" y="30" width="8" height="12" fill="#86EFAC" transform="rotate(-30 49 36)"/>
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-sm md:text-4xl font-serif text-gray-800 mb-4">
            Emily's Banquet Hall and Event Center is an Event Venue in Los Angeles, CA
          </h2>
          <p className="text-xl text-pink-600 font-medium mb-2 italic">
            The best food make you feel good!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image with Decorative Shapes */}
          <div className="relative animate-slide-in-left">
            {/* Main Image Container with Unique Shape */}
            <div className="relative">
              {/* Decorative Shape Behind Image */}
              <div className="absolute -top-6 -left-6 w-full h-full">
                <svg viewBox="0 0 400 500" className="w-full h-full opacity-20">
                  <path 
                    d="M 50 250 Q 50 50 200 50 Q 350 50 350 250 Q 350 450 200 450 Q 50 450 50 250 Z" 
                    fill="url(#gradient1)"
                  />
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EC4899"/>
                      <stop offset="50%" stopColor="#A855F7"/>
                      <stop offset="100%" stopColor="#3B82F6"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Image with Organic Shape Clip Path */}
              {/* IMPORTANT: Replace the image URL below with your actual Emily's Banquet Hall photo */}
              <div 
                className="relative z-10 overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500"
                style={{
                  clipPath: "polygon(0% 10%, 10% 0%, 90% 0%, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0% 90%)"
                }}
              >
                <Image 
                  src="/images/about.jpg" 
                  alt="Emily's Banquet Hall Interior" 
                  className="w-full h-[600px] object-cover"
                  width={600}
                  height={600}
                  unoptimized
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent"></div>
              </div>

              {/* Decorative Corner Accent - Top Right */}
              <div className="absolute -top-4 -right-4 animate-spin-slow">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="35" stroke="#F472B6" strokeWidth="2" strokeDasharray="5,5"/>
                  <circle cx="40" cy="40" r="25" fill="#FDE68A" opacity="0.6"/>
                </svg>
              </div>

              {/* Decorative Corner Accent - Bottom Left */}
              <div className="absolute -bottom-4 -left-4 animate-pulse-slow">
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                  <rect x="25" y="25" width="50" height="50" fill="#C084FC" opacity="0.4" transform="rotate(45 50 50)"/>
                  <circle cx="50" cy="50" r="20" fill="#EC4899" opacity="0.6"/>
                </svg>
              </div>
            </div>

            {/* Floating Badge - Moved outside to be always visible */}
            <div className="absolute bottom-8 right-8 bg-white rounded-full shadow-2xl p-6 animate-float z-20">
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-600">20+</div>
                <div className="text-sm text-gray-600 font-medium">Years</div>
                <div className="text-xs text-gray-500">Experience</div>
              </div>
            </div>

            {/* Additional Decorative Shapes */}
            <div className="absolute top-1/2 -left-8 opacity-60 animate-bounce-slow">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path d="M30 5L35 25L55 30L35 35L30 55L25 35L5 30L25 25L30 5Z" fill="#FDE047"/>
              </svg>
            </div>

            <div className="absolute top-1/4 -right-6 opacity-50 animate-spin-slow">
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                <circle cx="25" cy="25" r="20" stroke="#EC4899" strokeWidth="3" strokeDasharray="10,5"/>
              </svg>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6 animate-slide-in-right">
            <div className="inline-block px-4 py-2 bg-pink-100 rounded-full">
              <span className="text-pink-600 font-semibold text-sm tracking-wider">EVENT VENUE IN LOS ANGELES, CA</span>
            </div>

          
            <div className="w-20 h-1 bg-rose-600 hover:bg-rose-700 rounded-full"></div>

            <p className="text-gray-600 leading-relaxed text-lg">
              Welcome to Emily's Banquet Hall and Event Center, your number one event venue serving Los Angeles, CA and the surrounding area! Here at Emily's Banquet Hall and Event Center, we are incredibly passionate about making your events beautiful enough to evoke emotion and love for years to come.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We have 20 years of experience in this industry and our integrity, style, and professionalism are easily recognizable in everything we do. No matter the occasion, we offer the best in event planning and coordinating to help make your vision come to life.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Emily's Banquet Hall and Event Center is the ultimate special event venue, more than suitable for both indoor and outdoor weddings, private parties, and corporate events. We would love to be your venue of choice!
            </p>

           
            {/* CTA Button */}
            <div className="pt-6">
              <button className="bg-rose-600 hover:bg-rose-700 text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer">
                Venue @ Huntington Park
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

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
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }

        @keyframes bounceSlow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-slide-in-left {
          animation: slideInLeft 1s ease-out;
        }

        .animate-slide-in-right {
          animation: slideInRight 1s ease-out;
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spinSlow 20s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulseSlow 3s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounceSlow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;