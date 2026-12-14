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
import { products } from "@/data/products";

export const metadata = {
  title:
    "Vape Shop Hyderabad | #1 Online Vape Store in Hyderabad – Free 2-Hr Delivery",
  description:
    "Vape Shop Hyderabad (VSH) — Hyderabad's #1 vape shop for 100% QR-verified disposable vapes, pod systems, IQOS ILUMA & TEREA sticks, e-liquids & nic salts. Order online with free 2-hour discreet delivery & Cash on Delivery across Hyderabad.",
  keywords: [
    "vape shop hyderabad",
    "best vape shop in hyderabad",
    "vape store hyderabad",
    "online vape shop hyderabad",
    "vape shop near me hyderabad",
    "buy vapes in hyderabad",
    "vape delivery hyderabad",
    "disposable vapes hyderabad",
    "iqos terea hyderabad",
    "iqos iluma hyderabad",
  ],
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com",
    siteName: "VSH Vape Shop Hyderabad",
    title:
      "Vape Shop Hyderabad | #1 Online Vape Store in Hyderabad – Free 2-Hr Delivery",
    description:
      "VSH Vape Shop Hyderabad — Buy 100% QR-verified Elfbar, Lost Mary, iGET, IQOS ILUMA & TEREA sticks, Uwell Caliburn & Vaporesso in Hyderabad with free 2-hour doorstep delivery & COD.",
    images: [
      {
        url: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
        width: 1200,
        height: 630,
        alt: "VSH Vape Shop Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vape Shop Hyderabad | #1 Online Vape Store in Hyderabad – Free 2-Hr Delivery",
    description:
      "VSH Vape Shop Hyderabad — Buy 100% QR-verified Elfbar, Lost Mary, iGET, IQOS ILUMA & TEREA sticks, Uwell Caliburn & Vaporesso in Hyderabad with free 2-hour doorstep delivery & COD.",
    images: [
      "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
    ],
  },
};

export default function Home() {
  const featuredList = products.slice(0, 12);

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

        {/* 5. Vaping Awareness & Health Information */}
        <VapingAwareness />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. CTA Banner */}
        <CtaBanner />

        {/* 8. Reviews */}
        <ReviewsSection />

        {/* 9. FAQ */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Clean ItemList JSON-LD linking to canonical Product pages */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Best Selling Vapes at Vape Shop Hyderabad",
            itemListOrder: "https://schema.org/ItemListOrderDescending",
            numberOfItems: featuredList.length,
            itemListElement: featuredList.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.name,
              url: `https://www.vapeshopshyderabad.com/products/${p.slug}`,
            })),
          }),
        }}
      />
    </>
  );
}
