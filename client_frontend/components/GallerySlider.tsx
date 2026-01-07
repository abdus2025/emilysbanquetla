"use client";

import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
}

const GallerySlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isMobile, setIsMobile] = useState(false);

  // Touch swipe refs
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  /* ------------------ SCREEN SIZE DETECTION ------------------ */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ------------------ IMAGES ------------------ */
  const galleryImages: GalleryImage[] = [
    { id: 1, src: "/images/1.jpg", title: "Grand Ballroom", category: "Venue" },
    { id: 2, src: "/images/2.jpg", title: "Elegant Wedding Setup", category: "Weddings" },
    { id: 3, src: "/images/3.jpeg", title: "Beautiful Decorations", category: "Decorations" },
    { id: 4, src: "/images/9.jpg", title: "Corporate Event", category: "Corporate" },
    { id: 5, src: "/images/10.jpg", title: "Reception Details", category: "Decorations" },
    { id: 6, src: "/images/11.jpg", title: "Romantic Wedding", category: "Weddings" },
    { id: 7, src: "/images/about.jpg", title: "Ceremony Setup", category: "Weddings" },
    { id: 8, src: "/images/banner.jpg", title: "Private Party", category: "Parties" },
    { id: 9, src: "/images/banner1.jpg", title: "Catering Excellence", category: "Catering" },
    { id: 10, src: "/images/banner2.jpg", title: "Floral Arrangements", category: "Decorations" },
    { id: 11, src: "/images/banner3.jpg", title: "Table Settings", category: "Decorations" }
  ];

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  /* ------------------ SLIDER LOGIC ------------------ */
  const imagesPerViewDesktop = 4;
  const maxIndexDesktop = Math.max(0, filteredImages.length - imagesPerViewDesktop);
  const maxIndexMobile = filteredImages.length - 1;

  const maxIndex = isMobile ? maxIndexMobile : maxIndexDesktop;

  const getCurrentTranslate = () => {
    if (isMobile) return currentIndex * 100;
    return currentIndex * (100 / imagesPerViewDesktop + 2);
  };

  /* ------------------ AUTOPLAY ------------------ */
  useEffect(() => {
    if (!isAutoPlay || selectedImage !== null) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, selectedImage, maxIndex]);

  /* ------------------ CONTROLS ------------------ */
  const goToPrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    setIsAutoPlay(false);
  };

  const getMaxIndex = () => maxIndex;

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setIsAutoPlay(false);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsAutoPlay(true);
  };

  /* ------------------ SWIPE ------------------ */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) diff > 0 ? goToNext() : goToPrevious();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="relative py-24 px-4 bg-gradient-to-br from-white via-purple-50 to-pink-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 opacity-10 animate-spin-slow pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <rect x="10" y="10" width="80" height="80" rx="8" stroke="#EC4899" strokeWidth="2"/>
          <rect x="20" y="20" width="60" height="60" rx="6" stroke="#F472B6" strokeWidth="2"/>
          <rect x="30" y="30" width="40" height="40" rx="4" stroke="#FBCFE8" strokeWidth="2"/>
        </svg>
      </div>

      <div className="absolute bottom-10 right-10 opacity-10 animate-float pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" stroke="#A855F7" strokeWidth="2"/>
          <circle cx="60" cy="60" r="35" stroke="#C084FC" strokeWidth="2"/>
          <circle cx="60" cy="60" r="20" stroke="#E9D5FF" strokeWidth="2"/>
        </svg>
      </div>

      <div className="max-w-[1800px] mx-auto h-full flex flex-col">
        <div className="relative flex-1 flex items-center">
          {/* Navigation Buttons - Only show on desktop */}
          <button
            onClick={goToPrevious}
            className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 bg-white/95 backdrop-blur-sm hover:bg-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 group"
            style={{ display: currentIndex > 0 ? 'block' : 'none' }}
            aria-label="Previous images"
          >
            <ChevronLeft className="w-8 h-8 text-purple-600 group-hover:text-pink-600 transition-colors" />
          </button>

          <button
            onClick={goToNext}
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 bg-white/95 backdrop-blur-sm hover:bg-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 group"
            style={{ display: currentIndex < getMaxIndex() ? 'block' : 'none' }}
            aria-label="Next images"
          >
            <ChevronRight className="w-8 h-8 text-purple-600 group-hover:text-pink-600 transition-colors" />
          </button>

          {/* Images Container */}
          <div
            className="overflow-hidden rounded-3xl w-full"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${getCurrentTranslate()}%)`,
                gap: isMobile ? '1.5rem' : '2rem',
              }}
            >
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  className="flex-shrink-0 group cursor-pointer"
                  style={{
                    width:
                      isMobile
                        ? '100%'
                        : `calc(25% - 24px)`, // Exact original desktop width
                  }}
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
                    <Image
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      width={600}
                      height={500}
                      unoptimized
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-white text-xl font-semibold mb-2">{image.title}</p>
                        <p className="text-pink-300 text-base">{image.category}</p>
                      </div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="bg-white/90 backdrop-blur-sm p-5 rounded-full">
                          <ZoomIn className="w-8 h-8 text-purple-600" />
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

      {/* Lightbox Modal - Swipe support added */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 group z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {selectedImage > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage - 1);
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>
          )}

          {selectedImage < filteredImages.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage + 1);
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>
          )}

          <div className="max-w-6xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].title}
              className="w-full h-full object-contain rounded-lg"
              width={1200}
              height={800}
              unoptimized
            />
            <div className="text-center mt-6">
              <h3 className="text-white text-2xl font-semibold mb-2">
                {filteredImages[selectedImage].title}
              </h3>
              <p className="text-pink-300 text-lg">{filteredImages[selectedImage].category}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 20s linear infinite; }
      `}</style>
    </section>
  );
};

export default GallerySlider;