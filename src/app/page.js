import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandsBar from "@/components/BrandsBar";
import StoreHighlights from "@/components/StoreHighlights";
import FeaturedProducts from "@/components/FeaturedProducts";
import VapingAwareness from "@/components/VapingAwareness";
import WhyChooseUs from "@/components/WhyChooseUs";
import CtaBanner from "@/components/CtaBanner";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" role="main" tabIndex={-1}>
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Brand Scroll */}
        <BrandsBar />

        {/* 3. Store Highlights & SEO Intro */}
        <StoreHighlights />

        {/* 4. Featured Products */}
        <FeaturedProducts />

        {/* 6. Vaping Awareness & Health Information */}
        <VapingAwareness />

        {/* 7. Why Choose Us */}
        <WhyChooseUs />

        {/* 6. CTA Banner */}
        <CtaBanner />

        {/* 7. Reviews */}
        <ReviewsSection />

        {/* 8. FAQ */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
