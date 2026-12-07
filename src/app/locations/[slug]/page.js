import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MdAccessTime,
  MdBolt,
  MdLocalShipping,
  MdLocationOn,
  MdVerified,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hyderabadLocations } from "@/data/locations";
import { formatINR, products } from "@/data/products";

export async function generateStaticParams() {
  return hyderabadLocations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = hyderabadLocations.find((l) => l.slug === slug);

  if (!loc) {
    return { title: "Location Not Found | VSH Vape Shop Hyderabad" };
  }

  const canonicalUrl = `https://www.vapeshopshyderabad.com/locations/${loc.slug}`;
  const title = `Express Vape Delivery in ${loc.name}, Hyderabad (${loc.deliveryTime}) – VSH`;
  const description = `${loc.description} Pincodes covered: ${loc.pincodes.join(", ")}. Key areas: ${loc.keyAreas}.`;

  return {
    title,
    description,
    keywords: [
      `vape delivery ${loc.name.toLowerCase()}`,
      `vape shop ${loc.name.toLowerCase()}`,
      `vape store ${loc.name.toLowerCase()}`,
      ...loc.pincodes.map((p) => `vape delivery ${p}`),
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "VSH Vape Shop Hyderabad",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocationHubPage({ params }) {
  const { slug } = await params;
  const loc = hyderabadLocations.find((l) => l.slug === slug);

  if (!loc) {
    notFound();
  }

  const topProducts = products.slice(0, 4);

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" role="main" className="vsh-hub-main">
        <div className="container">
          <nav aria-label="Breadcrumb" className="vsh-hub-breadcrumb">
            <ol>
              <li>
                <Link href="/">Vape Shop Hyderabad</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/locations">Hyderabad Locations</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="is-current">
                {loc.name}
              </li>
            </ol>
          </nav>

          <section className="vsh-hub-hero">
            <span className="vsh-hub-badge">
              <MdLocationOn aria-hidden="true" />
              <span>{loc.hubTitle}</span>
            </span>

            <h1>
              Express Vape Delivery in <span>{loc.name}</span>, Hyderabad
            </h1>

            <p className="vsh-hub-desc">{loc.description}</p>

            <div className="vsh-hub-meta-grid">
              <div className="vsh-hub-meta-card">
                <MdAccessTime aria-hidden="true" className="vsh-hub-icon" />
                <div>
                  <strong>Delivery Time</strong>
                  <span>Free • {loc.deliveryTime}</span>
                </div>
              </div>
              <div className="vsh-hub-meta-card">
                <MdLocalShipping aria-hidden="true" className="vsh-hub-icon" />
                <div>
                  <strong>Pincodes Covered</strong>
                  <span>{loc.pincodes.join(", ")}</span>
                </div>
              </div>
              <div className="vsh-hub-meta-card">
                <MdVerified aria-hidden="true" className="vsh-hub-icon" />
                <div>
                  <strong>Key Areas</strong>
                  <span>{loc.keyAreas}</span>
                </div>
              </div>
            </div>

            <div className="vsh-hub-ctas">
              <a
                href={`https://wa.me/919546694590?text=${encodeURIComponent(
                  `Hi VSH Vape Shop Hyderabad, I want free express delivery in ${loc.name} (${loc.pincodes[0]}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>Order in {loc.name} via WhatsApp</span>
              </a>
              <Link href="/#featured" className="btn btn-outline-gold">
                <MdBolt aria-hidden="true" />
                <span>Browse All {products.length} Products</span>
              </Link>
            </div>
          </section>

          <section aria-labelledby="hub-products-heading" className="vsh-hub-prods">
            <h2 id="hub-products-heading">
              Popular Vapes Ready for Dispatch in <span>{loc.name}</span>
            </h2>
            <ul className="vsh-hub-prod-grid">
              {topProducts.map((p) => (
                <li key={p.id}>
                  <Link href={`/products/${p.slug}`} className="vsh-hub-prod-card">
                    <img
                      src={p.image}
                      alt={p.alt}
                      width={260}
                      height={260}
                      loading="lazy"
                    />
                    <div>
                      <span>{p.brand}</span>
                      <h3>{p.name}</h3>
                      <strong>{formatINR(p.price)}</strong>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Location Hub + BreadcrumbList JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Store",
                  name: `VSH Vape Shop Hyderabad – ${loc.name}`,
                  url: `https://www.vapeshopshyderabad.com/locations/${loc.slug}`,
                  telephone: "+91-9546694590",
                  priceRange: "\u20b9\u20b9",
                  areaServed: [loc.name, "Hyderabad", ...loc.pincodes],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: loc.name,
                    addressRegion: "Telangana",
                    postalCode: loc.pincodes[0],
                    addressCountry: "IN",
                  },
                },
                {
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
                      name: "Hyderabad Locations",
                      item: "https://www.vapeshopshyderabad.com/locations",
                    },
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: loc.name,
                      item: `https://www.vapeshopshyderabad.com/locations/${loc.slug}`,
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </main>

      <Footer />

      <style>{`
        .vsh-hub-main {
          background: var(--color-white);
          padding: 24px 0 64px;
        }
        .vsh-hub-breadcrumb ol {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 20px;
        }
        .vsh-hub-breadcrumb .is-current {
          color: var(--color-primary);
          font-weight: 600;
        }
        .vsh-hub-hero {
          padding: clamp(24px, 4vw, 40px);
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.28);
          margin-bottom: 44px;
        }
        .vsh-hub-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.72rem;
          font-weight: 700;
          margin-bottom: 14px;
        }
        .vsh-hub-hero h1 {
          font-size: clamp(1.75rem, 3.5vw, 2.5rem);
          font-weight: 800;
          margin-bottom: 12px;
        }
        .vsh-hub-hero h1 span {
          color: var(--color-primary);
        }
        .vsh-hub-desc {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--color-text-muted);
          max-width: 720px;
          margin-bottom: 24px;
        }
        .vsh-hub-meta-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 24px;
        }
        .vsh-hub-meta-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 14px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-sm);
        }
        .vsh-hub-icon {
          font-size: 1.25rem;
          color: var(--color-primary);
          flex-shrink: 0;
          margin-top: 2px;
        }
        .vsh-hub-meta-card strong {
          display: block;
          font-size: 0.78rem;
          color: var(--color-text);
          margin-bottom: 2px;
        }
        .vsh-hub-meta-card span {
          font-size: 0.78rem;
          color: var(--color-text-muted);
        }
        .vsh-hub-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .vsh-hub-prods h2 {
          font-size: 1.4rem;
          font-weight: 800;
          margin-bottom: 20px;
        }
        .vsh-hub-prods h2 span {
          color: var(--color-primary);
        }
        .vsh-hub-prod-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .vsh-hub-prod-card {
          display: flex;
          flex-direction: column;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--color-white);
          height: 100%;
        }
        .vsh-hub-prod-card img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
        }
        .vsh-hub-prod-card div {
          padding: 12px;
        }
        .vsh-hub-prod-card span {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-gold-dark);
        }
        .vsh-hub-prod-card h3 {
          font-size: 0.84rem;
          font-weight: 700;
          margin: 4px 0 8px;
        }
        .vsh-hub-prod-card strong {
          color: var(--color-primary);
          font-size: 0.95rem;
        }
        @media (max-width: 900px) {
          .vsh-hub-meta-grid {
            grid-template-columns: 1fr;
          }
          .vsh-hub-prod-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </>
  );
}
