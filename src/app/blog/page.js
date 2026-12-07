import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import BlogListClient from "@/components/BlogListClient";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Vape Blog Hyderabad | Buying Guides, Reviews & Delivery Tips – VSH",
  description:
    "Read expert vape buying guides, Elfbar vs Lost Mary comparisons, Uwell Caliburn reviews, nic salt advice, and free Hyderabad delivery tips from VSH Vape Shop Hyderabad.",
  keywords: [
    "vape blog hyderabad",
    "best disposable vape hyderabad",
    "elfbar verification hyderabad",
    "vape shop hyderabad guide",
    "vape shop hyderabad",
  ],
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com/blog",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com/blog",
    siteName: "VSH Vape Shop Hyderabad",
    title: "Vape Blog Hyderabad | Buying Guides, Reviews & Delivery Tips – VSH",
    description:
      "Read expert vape buying guides, Elfbar vs Lost Mary comparisons, Uwell Caliburn reviews, and free Hyderabad delivery tips from VSH Vape Shop Hyderabad.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Blog Hyderabad | Buying Guides, Reviews & Delivery Tips – VSH",
    description:
      "Read expert vape buying guides, Elfbar vs Lost Mary comparisons, Uwell Caliburn reviews, and free Hyderabad delivery tips from VSH Vape Shop Hyderabad.",
  },
};

export default function BlogPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <BlogListClient />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Vape Shop Hyderabad",
                item: "https://www.vapeshopshyderabad.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://www.vapeshopshyderabad.com/blog",
              },
            ],
          }),
        }}
      />
    </>
  );
}
