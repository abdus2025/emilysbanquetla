"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  backgroundImage?: string;
  height?: "small" | "medium" | "large";
  showDecorations?: boolean;
}

const CommonBanner: React.FC<BannerProps> = ({
  title,
  subtitle,
  breadcrumbs = [],
  backgroundImage,
  height = "medium",
  showDecorations = true,
}) => {
  const heightClasses = {
    small: "h-[300px]",
    medium: "h-[400px]",
    large: "h-[500px]",
  };

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}
      style={{
        background: backgroundImage
          ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${backgroundImage})`
          : `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/banner.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 animate-fade-in-up">
          {title}
        </h1>
      </div>

     
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-fade-in-up-delayed {
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }
      `}</style>
    </section>
  );
};

export default CommonBanner;