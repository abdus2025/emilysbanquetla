"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Gallery", href: "#gallery" },
    { label: "Blogs", href: "/blogs" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-25">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-gray-700 hover:text-rose-600 transition-colors z-50"
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-gray-700 hover:text-rose-600 transition-colors font-light text-md"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo - Perfectly Centered */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <h1
                className="font-serif text-3xl sm:text-4xl tracking-wide text-gray-800 whitespace-nowrap"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="relative inline-flex items-center">
                  <svg
                    className="absolute -left-14 sm:-left-16 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-8"
                    viewBox="0 0 50 32"
                    fill="none"
                  >
                    <path
                      d="M 5 16 Q 15 8, 25 16 Q 35 24, 45 16"
                      stroke="rgb(251 207 232)"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                  <Image
                    src="/images/logo.png"
                    alt="Emily's Banquet Hall Logo"
                    width={190}
                    height={90}
                    className="mx-auto"
                  />
                  <svg
                    className="absolute -right-14 sm:-right-16 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-8"
                    viewBox="0 0 50 32"
                    fill="none"
                  >
                    <path
                      d="M 5 16 Q 15 8, 25 16 Q 35 24, 45 16"
                      stroke="rgb(251 207 232)"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Enquiry Button */}
            <a
              target="_blank"
              href="https://www.emilysbanquethall.com/"
              className="bg-rose-600 hover:bg-rose-700 text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg hidden sm:block"
            >
              Venue @ Huntington Park
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar - NOW WORKS PERFECTLY */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileMenuOpen ? "block" : "hidden"
        }`}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-60 transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={`fixed inset-y-0 left-0 w-80 max-w-full bg-gradient-to-br from-purple-50 via-pink-50 to-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">Emily's Banquet</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-600 hover:text-rose-600 transition-colors"
            >
              <X size={28} />
            </button>
          </div>

          <nav className="p-6 space-y-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-medium text-gray-700 hover:text-rose-600 transition-colors py-3 border-b border-gray-100 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="absolute bottom-8 left-6 right-6">
            <a
              href="#enquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full bg-rose-600 hover:bg-rose-700 text-white text-center py-4 rounded-full font-semibold text-lg transition-all shadow-lg"
            >
              Enquiry Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
