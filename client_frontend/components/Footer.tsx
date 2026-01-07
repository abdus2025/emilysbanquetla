"use client";

import React, { useState, FormEvent, useEffect } from "react";
import { CreditCard, Mail, Phone, MapPin, Clock, ChevronUp } from "lucide-react";
import Image from "next/image";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  // Show/hide back-to-top button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-100 relative overflow-hidden">
      
      {/* Left Side Floral Decoration */}
      <img
        src="https://png.pngtree.com/png-vector/20250610/ourmid/pngtree-watercolor-floral-illustration-with-pale-blue-flowers-png-image_16515567.png"
        alt="Decorative Flower Left"
        className="pointer-events-none absolute top-1/2 left-[-100px] w-[400px] opacity-15 -translate-y-1/2 rotate-[-12deg]"
      />

      {/* Right Side Floral Decoration (flipped for symmetry) */}
      <img
        src="https://png.pngtree.com/png-vector/20250610/ourmid/pngtree-watercolor-floral-illustration-with-pale-blue-flowers-png-image_16515567.png"
        alt="Decorative Flower Right"
        className="pointer-events-none absolute top-1/3 right-[-100px] w-[380px] opacity-15 scale-x-[-1] rotate-[10deg]"
      />

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <Image
              src="/images/logo.png"
              alt="Emily's Banquet Hall Logo"
              width={200}
              height={120}
              className="mx-auto"
              unoptimized
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* What Makes Us Proud */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800 mb-4">
              What Makes Us Proud
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="text-rose-500 mr-2">•</span>
                <span>20 Years Experience</span>
              </li>
              <li className="flex items-start">
                <span className="text-rose-500 mr-2">•</span>
                <span>Affordable Rates</span>
              </li>
              <li className="flex items-start">
                <span className="text-rose-500 mr-2">•</span>
                <span>Good Customer Feedback</span>
              </li>
              <li className="flex items-start">
                <span className="text-rose-500 mr-2">•</span>
                <span>Specials on Fridays and Sundays</span>
              </li>
            </ul>
          </div>

          {/* Locations & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-4">
                Locations Served
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-rose-500 mr-2">•</span>
                  <span>Los Angeles, CA</span>
                </li>
                <li className="flex items-start">
                  <span className="text-rose-500 mr-2">•</span>
                  <span>Surrounding Areas</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-medium text-gray-800 mb-3">
                Emily&apos;s Banquet Hall and Event Center
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start">
                  <MapPin size={16} className="text-rose-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>3355 N. Eastern Ave, Los Angeles, CA 90032</span>
                </div>
                <div className="flex items-center">
                  <Phone size={16} className="text-rose-500 mr-2 flex-shrink-0" />
                  <a href="tel:5624547887" className="hover:text-rose-600 transition-colors">
                    (562) 454-7887
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail size={16} className="text-rose-500 mr-2 flex-shrink-0" />
                  <a href="mailto:evetplanner635@gmail.com" className="hover:text-rose-600 transition-colors break-all">
                    evetplanner635@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800 mb-4">
              Payment Methods
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <svg className="h-6" viewBox="0 0 48 32" fill="none">
                  <rect width="48" height="32" rx="4" fill="white" />
                  <text x="24" y="20" fontSize="14" fontWeight="bold" fill="#1434CB" textAnchor="middle">
                    VISA
                  </text>
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <svg className="h-6" viewBox="0 0 48 32" fill="none">
                  <circle cx="18" cy="16" r="8" fill="#EB001B" />
                  <circle cx="30" cy="16" r="8" fill="#F79E1B" />
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <svg className="h-6" viewBox="0 0 48 32" fill="none">
                  <rect width="48" height="32" rx="4" fill="#006FCF" />
                  <text x="24" y="20" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
                    AMEX
                  </text>
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <svg className="h-6" viewBox="0 0 48 32" fill="none">
                  <rect width="48" height="32" rx="4" fill="#FF6000" />
                  <circle cx="40" cy="16" r="6" fill="#FFA500" />
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <svg className="h-6" viewBox="0 0 48 32" fill="none">
                  <text x="24" y="20" fontSize="11" fontWeight="bold" fill="#003087" textAnchor="middle">
                    PayPal
                  </text>
                </svg>
              </div>
              <div className="bg-white border border-gray-200 rounded p-2 flex items-center justify-center h-12 cursor-pointer">
                <CreditCard size={20} className="text-gray-600" />
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <Clock size={18} className="text-rose-500 mr-2" />
              Business Hours
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Monday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Tuesday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Wednesday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Thursday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Friday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Saturday</span><span className="text-gray-800 font-medium">2PM - 3AM</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Sunday</span><span className="text-gray-800 font-medium">10AM - 5PM</span></div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-500 font-light">
              Copyright © 2020-2024 Emily's Banquet Hall and Event Center. All Rights Reserved.
            </p>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-500 font-light">Design & Hosted by: </span>
              <a href="https://www.wxperts.co" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <Image src="/images/wxperts_powerdby.JPG" alt="Powered by wxperts" width={90} height={30} className="h-auto" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Go to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed cursor-pointer bottom-8 right-8 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 z-50 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <ChevronUp size={28} />
        </button>
      )}
    </footer>
  );
};

export default Footer;