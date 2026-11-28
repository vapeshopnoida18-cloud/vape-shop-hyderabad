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
  ],
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <BlogListClient />
      <Footer />
    </>
  );
}
