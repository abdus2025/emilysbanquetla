import AboutSection from "@/components/about-section";
import BlogsSection from "@/components/Blogs";
import GallerySlider from "@/components/GallerySlider";
import HeroSlider from "@/components/HeroSlider";
import ServicesSection from "@/components/Services";
import TestimonialsSection from "@/components/Testimonials";
import WeddingCategories from "@/components/wedding-categories";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main>
        <HeroSlider />
        <AboutSection />
        <WeddingCategories />
        <ServicesSection />
        <BlogsSection />
        <TestimonialsSection />
        <GallerySlider />
      </main>
    </div>
  );
}
