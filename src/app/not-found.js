import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page Not Found | VSH Vape Shop Hyderabad",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main
        id="main-content"
        role="main"
        style={{
          padding: "72px 20px",
          textAlign: "center",
          maxWidth: "680px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "12px" }}>
          Page Not Found — VSH Vape Shop Hyderabad
        </h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "28px" }}>
          The page you are looking for may have moved. Browse our genuine
          disposable vapes, pod systems, and express Hyderabad delivery hubs
          below.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link href="/" className="btn btn-primary">
            Vape Shop Hyderabad Home
          </Link>
          <Link href="/#featured" className="btn btn-gold">
            Browse All Vapes
          </Link>
          <Link href="/locations" className="btn btn-outline-gold">
            Hyderabad Locations
          </Link>
          <Link href="/blog" className="btn btn-outline-gold">
            Vape Buying Guides
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
