import Link from "next/link";
import {
  MdArticle,
  MdLocationOn,
  MdMap,
  MdShoppingBag,
  MdVerified,
} from "react-icons/md";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, formatINR } from "@/data/products";
import { hyderabadLocations } from "@/data/locations";
import { blogPosts } from "@/data/blogs";

export const metadata = {
  title: "Sitemap | VSH Vape Shop Hyderabad – All Pages, Locations & Products",
  description:
    `Complete HTML sitemap for VSH Vape Shop Hyderabad. Browse all ${products.length} authentic vape products, ${hyderabadLocations.length} Hyderabad express delivery hubs, and ${blogPosts.length} vaping guides.`,
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com/sitemap",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com/sitemap",
    siteName: "VSH Vape Shop Hyderabad",
    title: "Sitemap | VSH Vape Shop Hyderabad – All Pages, Locations & Products",
    description:
      "Complete HTML sitemap for VSH Vape Shop Hyderabad. Browse all authentic vape products, Hyderabad express delivery hubs, and vaping guides.",
  },
};

export default function HtmlSitemapPage() {
  const mainPages = [
    { label: "Home — VSH Vape Shop Hyderabad", href: "/" },
    { label: `Products Catalog (${products.length} Devices & Nic Salts)`, href: "/#featured" },
    { label: `Hyderabad Store Locations & Express Hubs (${hyderabadLocations.length})`, href: "/locations" },
    { label: `Vape Blog & Buying Guides (${blogPosts.length})`, href: "/blog" },
    { label: "Hyderabad Vape Guide & Delivery Areas", href: "/#why-us" },
    { label: "Vaping Awareness & Laws in India", href: "/#awareness" },
    { label: "Customer Reviews (20 Verified)", href: "/#reviews" },
    { label: "Frequently Asked Questions (FAQs)", href: "/#faqs" },
    { label: "XML Sitemap (sitemap.xml)", href: "/sitemap.xml" },
  ];

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" role="main" className="vsh-map-main">
        <div className="container">
          <nav aria-label="Breadcrumb" className="vsh-map-breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="is-current">
                Sitemap
              </li>
            </ol>
          </nav>

          <header className="vsh-map-header">
            <span className="vsh-map-pill">
              <MdMap aria-hidden="true" />
              <span>Complete Site Directory &amp; SEO Index</span>
            </span>
            <h1 className="vsh-map-title">
              VSH Vape Shop Hyderabad — <span>Sitemap</span>
            </h1>
            <p className="vsh-map-sub">
              Quickly navigate every page, Hyderabad express delivery hub,
              authentic vape product, and buying guide on{" "}
              <strong>VSH Vape Shop Hyderabad</strong>.
            </p>
          </header>

          <div className="vsh-map-grid">
            {/* 1. Main Pages */}
            <section aria-labelledby="map-main" className="vsh-map-card">
              <h2 id="map-main" className="vsh-map-card-title">
                <MdVerified aria-hidden="true" className="vsh-map-icon" />
                <span>Main Pages ({mainPages.length})</span>
              </h2>
              <ul className="vsh-map-list">
                {mainPages.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="vsh-map-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* 2. Hyderabad Locations */}
            <section aria-labelledby="map-loc" className="vsh-map-card">
              <h2 id="map-loc" className="vsh-map-card-title">
                <MdLocationOn aria-hidden="true" className="vsh-map-icon" />
                <span>
                  Hyderabad Delivery Hubs ({hyderabadLocations.length})
                </span>
              </h2>
              <ul className="vsh-map-list">
                {hyderabadLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="vsh-map-link"
                    >
                      Vape Shop in {loc.name}, Hyderabad ({loc.deliveryTime}) —
                      Pincodes: {loc.pincodes.join(", ")}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. All 25 Products */}
            <section
              aria-labelledby="map-prod"
              className="vsh-map-card vsh-map-card-wide"
            >
              <h2 id="map-prod" className="vsh-map-card-title">
                <MdShoppingBag aria-hidden="true" className="vsh-map-icon" />
                <span>All Authentic Vape Products ({products.length})</span>
              </h2>
              <ul className="vsh-map-list vsh-map-list-2col">
                {products.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="vsh-map-link"
                    >
                      {p.name} — {formatINR(p.price)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. All 12 Blog Guides */}
            <section
              aria-labelledby="map-blog"
              className="vsh-map-card vsh-map-card-wide"
            >
              <h2 id="map-blog" className="vsh-map-card-title">
                <MdArticle aria-hidden="true" className="vsh-map-icon" />
                <span>Hyderabad Vaping Guides &amp; Blog ({blogPosts.length})</span>
              </h2>
              <ul className="vsh-map-list vsh-map-list-2col">
                {blogPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="vsh-map-link">
                      {post.title} ({post.category})
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* BreadcrumbList JSON-LD */}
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
                  name: "Home",
                  item: "https://www.vapeshopshyderabad.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Sitemap",
                  item: "https://www.vapeshopshyderabad.com/sitemap",
                },
              ],
            }),
          }}
        />
      </main>

      <Footer />

      <style>{`
        .vsh-map-main {
          background-color: var(--color-white);
          padding: 24px 0 var(--section-pb);
        }

        .vsh-map-breadcrumb ol {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 18px;
        }

        .vsh-map-breadcrumb a:hover {
          color: var(--color-primary);
        }

        .vsh-map-breadcrumb .is-current {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-map-header {
          max-width: 720px;
          margin-bottom: 32px;
        }

        .vsh-map-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.35);
          color: var(--color-primary);
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 14px;
        }

        .vsh-map-title {
          font-size: clamp(1.75rem, 3.6vw, 2.5rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.2;
          margin-bottom: 10px;
        }

        .vsh-map-title span {
          color: var(--color-primary);
        }

        .vsh-map-sub {
          font-size: 0.9375rem;
          line-height: 1.65;
          color: var(--color-text-muted);
        }

        .vsh-map-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .vsh-map-card {
          padding: 24px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-gray);
          background: var(--color-white);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
        }

        .vsh-map-card-wide {
          grid-column: 1 / -1;
        }

        .vsh-map-card-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--color-primary);
          padding-bottom: 12px;
          margin-bottom: 14px;
          border-bottom: 1px solid var(--color-gray);
        }

        .vsh-map-icon {
          color: var(--color-gold-dark);
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .vsh-map-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .vsh-map-list-2col {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 24px;
        }

        .vsh-map-link {
          font-size: 0.84rem;
          font-weight: 500;
          color: var(--color-dark-gray);
          line-height: 1.45;
          display: inline-block;
          transition: color 0.18s ease, transform 0.18s ease;
        }

        .vsh-map-link:hover {
          color: var(--color-primary);
          transform: translateX(3px);
          text-decoration: underline;
        }

        @media (max-width: 820px) {
          .vsh-map-grid,
          .vsh-map-list-2col {
            grid-template-columns: 1fr;
          }
          .vsh-map-card {
            padding: 18px;
          }
        }
      `}</style>
    </>
  );
}
