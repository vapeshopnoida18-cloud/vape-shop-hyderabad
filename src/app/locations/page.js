import Link from "next/link";
import {
  MdAccessTime,
  MdBolt,
  MdCheckCircleOutline,
  MdChevronRight,
  MdLocalShipping,
  MdLocationOn,
  MdVerifiedUser,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hyderabadLocations } from "@/data/locations";

export const metadata = {
  title:
    "Hyderabad Delivery Locations | 12 Express Vape Delivery Hubs – VSH",
  description:
    "Explore VSH express delivery hubs across Banjara Hills, Jubilee Hills, Madhapur, HITEC City, Gachibowli, Kondapur, Kukatpally & Secunderabad. Free 45–120 min doorstep delivery from VSH Vape Shop Hyderabad.",
  keywords: [
    "vape delivery hyderabad locations",
    "express vape delivery hyderabad",
    "vape delivery banjara hills",
    "vape delivery jubilee hills",
    "vape delivery madhapur",
    "vape delivery hitec city",
    "vape delivery gachibowli",
    "hyderabad vape delivery hubs",
  ],
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com/locations",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com/locations",
    siteName: "VSH Vape Shop Hyderabad",
    title:
      "Hyderabad Delivery Locations | 12 Express Vape Delivery Hubs – VSH",
    description:
      "Free 45–120 min express delivery across Banjara Hills, Jubilee Hills, Madhapur, HITEC City, Gachibowli, Kondapur & Secunderabad from VSH Vape Shop Hyderabad.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Hyderabad Delivery Locations | 12 Express Vape Delivery Hubs – VSH",
    description:
      "Free 45–120 min express delivery across Banjara Hills, Jubilee Hills, Madhapur, HITEC City, Gachibowli, Kondapur & Secunderabad.",
  },
};

const networkBenefits = [
  {
    Icon: MdAccessTime,
    title: "Free 45–120 Min Dispatch",
    desc: "Direct hyperlocal point-to-point courier delivery across all central and suburban Hyderabad zones at zero delivery fee.",
  },
  {
    Icon: MdVerifiedUser,
    title: "100% Genuine QR",
    desc: "Every device carries an uncompromised manufacturer scratch code verifiable on official brand sites.",
  },
  {
    Icon: MdLocalShipping,
    title: "100% Discreet Packing",
    desc: "Zero outer product labels or mentions. Plain tamper-sealed packaging ideal for tech parks and apartments.",
  },
  {
    Icon: MdBolt,
    title: "Live Stock Support",
    desc: "Real-time flavour and device availability confirmed via WhatsApp concierge before express dispatch.",
  },
];

const deliveryFaqs = [
  {
    q: "How do I place an express order for my Hyderabad location?",
    a: 'Click the "Order on WhatsApp" button, share your preferred device, flavour, and Hyderabad delivery pincode. Our dispatch coordinator confirms live availability and assigns the nearest rider with free delivery.',
  },
  {
    q: "What if my specific Hyderabad pincode is not listed?",
    a: "We deliver to all pincodes across Hyderabad and Secunderabad via our express rider network and same-day courier partners. Message us on WhatsApp to get the exact ETA for your address.",
  },
  {
    q: "Is delivery really free across all Hyderabad hubs?",
    a: "Yes. VSH Vape Shop Hyderabad offers 100% free delivery on all orders with no minimum order value across every active Hyderabad hub.",
  },
  {
    q: "Can I pay via Cash on Delivery or UPI at my doorstep?",
    a: "Yes, we support Cash on Delivery (COD) as well as instant UPI (GPay, PhonePe, Paytm) and Cards across all 12 Hyderabad delivery hubs.",
  },
];

export default function LocationsPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" role="main" className="vsh-loc-main">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="vsh-loc-breadcrumb">
            <ol className="vsh-loc-crumb-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="vsh-loc-crumb-current">
                Hyderabad Locations
              </li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="vsh-loc-header">
            <span className="vsh-loc-eyebrow">
              <MdLocationOn aria-hidden="true" />
              <span>
                Local Express Hub Network • {hyderabadLocations.length} Active
                Hyderabad Corridors
              </span>
            </span>

            <h1 className="vsh-loc-title">
              Hyderabad Delivery{" "}
              <span className="vsh-loc-highlight">
                Locations &amp; Express Hubs
              </span>
            </h1>

            <p className="vsh-loc-subtitle">
              We operate dedicated local dispatch hubs across Hyderabad to
              guarantee free 45 to 120 minutes doorstep courier delivery from{" "}
              <Link href="/" style={{ color: "var(--color-primary)", fontWeight: 700, textDecoration: "underline" }}>
                VSH Vape Shop Hyderabad
              </Link>
              . Browse our{" "}
              <Link href="/#featured" style={{ color: "var(--color-primary)", fontWeight: 600 }}>
                full product catalog
              </Link>{" "}
              or select your neighborhood below for quick WhatsApp ordering.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "18px" }}>
              <Link href="/#featured" className="btn btn-primary btn-sm">
                Shop All Vapes &amp; Pod Kits
              </Link>
              <a
                href="https://wa.me/919546694590?text=Hi%20VSH%20Vape%20Shop%20Hyderabad%2C%20I%20want%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>Order on WhatsApp (+91 95466 94590)</span>
              </a>
            </div>
          </header>

          {/* 12 Locations 3-Column Grid */}
          <section aria-label="Hyderabad express delivery hubs">
            <ul className="vsh-loc-grid">
              {hyderabadLocations.map((loc) => (
                <li key={loc.slug}>
                  <article className="vsh-loc-card">
                    <div className="vsh-loc-card-top">
                      <div>
                        <h2 className="vsh-loc-card-name">{loc.name}</h2>
                        <p className="vsh-loc-card-hub">
                          <MdLocationOn
                            aria-hidden="true"
                            className="vsh-loc-pin"
                          />
                          <span>{loc.hubTitle}</span>
                        </p>
                      </div>
                      <span className="vsh-loc-time-pill">
                        <MdAccessTime aria-hidden="true" />
                        <span>{loc.deliveryTime}</span>
                      </span>
                    </div>

                    <p className="vsh-loc-card-desc">{loc.description}</p>

                    <div className="vsh-loc-meta-group">
                      <span className="vsh-loc-meta-label">
                        Pincodes Covered:
                      </span>
                      <div className="vsh-loc-pincodes">
                        {loc.pincodes.map((pin) => (
                          <span key={pin} className="vsh-loc-pin-badge">
                            {pin}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="vsh-loc-meta-group">
                      <span className="vsh-loc-meta-label">Key Areas:</span>
                      <p className="vsh-loc-key-areas">{loc.keyAreas}</p>
                    </div>

                    <div className="vsh-loc-card-actions">
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="vsh-loc-explore-btn"
                      >
                        <span>Explore Hub</span>
                        <MdChevronRight aria-hidden="true" />
                      </Link>
                      <a
                        href={`https://wa.me/919546694590?text=${encodeURIComponent(
                          `Hi VSH Vape Shop Hyderabad, I want free express delivery in ${loc.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Order on WhatsApp for ${loc.name} delivery`}
                        className="vsh-loc-wa-btn"
                      >
                        <FaWhatsapp aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </section>

          {/* Why Hyderabad Chooses Our Express Delivery Network */}
          <section
            aria-labelledby="network-heading"
            className="vsh-loc-network-box"
          >
            <h2 id="network-heading" className="vsh-loc-network-title">
              Why Hyderabad Chooses Our{" "}
              <span>Express Delivery Network</span>
            </h2>

            <ul className="vsh-loc-benefits-grid">
              {networkBenefits.map((b) => {
                const IconComponent = b.Icon;
                return (
                  <li key={b.title} className="vsh-loc-benefit-card">
                    <span aria-hidden="true" className="vsh-loc-benefit-icon">
                      <IconComponent />
                    </span>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Frequently Asked Questions About Hyderabad Vape Delivery */}
          <section
            aria-labelledby="loc-faq-heading"
            className="vsh-loc-faq-section"
          >
            <header className="vsh-loc-faq-header">
              <h2 id="loc-faq-heading" className="vsh-loc-faq-title">
                Frequently Asked Questions About{" "}
                <span>Hyderabad Vape Delivery</span>
              </h2>
              <p className="vsh-loc-faq-sub">
                Clear, straightforward answers for Hyderabad &amp; Secunderabad
                customers.
              </p>
            </header>

            <div className="vsh-loc-faq-list">
              {deliveryFaqs.map((faq) => (
                <article key={faq.q} className="vsh-loc-faq-item">
                  <h3>
                    <MdCheckCircleOutline
                      aria-hidden="true"
                      className="vsh-loc-faq-icon"
                    />
                    <span>{faq.q}</span>
                  </h3>
                  <p>{faq.a}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* JSON-LD FAQPage + BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "FAQPage",
                  mainEntity: deliveryFaqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: f.a,
                    },
                  })),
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
                  ],
                },
              ],
            }),
          }}
        />
      </main>

      <Footer />

      <style>{`
        .vsh-loc-main {
          background-color: var(--color-white);
          padding: 24px 0 clamp(48px, 6vw, 80px);
        }

        .vsh-loc-breadcrumb {
          margin-bottom: 18px;
        }

        .vsh-loc-crumb-list {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .vsh-loc-crumb-list a:hover {
          color: var(--color-primary);
        }

        .vsh-loc-crumb-current {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-loc-header {
          max-width: 780px;
          margin-bottom: clamp(28px, 4vw, 44px);
        }

        .vsh-loc-eyebrow {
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
          letter-spacing: 0.04em;
          margin-bottom: 16px;
        }

        .vsh-loc-title {
          font-size: clamp(1.75rem, 3.6vw, 2.65rem);
          font-weight: 800;
          line-height: 1.18;
          color: var(--color-text);
          margin-bottom: 14px;
        }

        .vsh-loc-highlight {
          color: var(--color-primary);
        }

        .vsh-loc-subtitle {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--color-text-muted);
        }

        /* â”€â”€ 3-Column Locations Grid â”€â”€ */
        .vsh-loc-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 56px;
        }

        .vsh-loc-card {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 22px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.22s ease, border-color 0.22s ease,
            box-shadow 0.22s ease;
        }

        .vsh-loc-card:hover {
          transform: translateY(-3px);
          border-color: var(--color-gold);
          box-shadow: 0 10px 26px rgba(166, 113, 21, 0.12);
        }

        .vsh-loc-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
        }

        .vsh-loc-card-name {
          font-size: 1.125rem;
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .vsh-loc-card-hub {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--color-gold-dark);
        }

        .vsh-loc-pin {
          font-size: 0.9rem;
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .vsh-loc-time-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: rgba(169, 1, 2, 0.07);
          color: var(--color-primary);
          font-size: 0.68rem;
          font-weight: 700;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .vsh-loc-card-desc {
          font-size: 0.825rem;
          line-height: 1.6;
          color: var(--color-text-muted);
          margin-bottom: 14px;
          flex: 1;
        }

        .vsh-loc-meta-group {
          margin-bottom: 12px;
        }

        .vsh-loc-meta-label {
          display: block;
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-mid-gray);
          margin-bottom: 6px;
        }

        .vsh-loc-pincodes {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .vsh-loc-pin-badge {
          padding: 3px 9px;
          border-radius: var(--radius-sm);
          background: var(--color-off-white);
          border: 1px solid var(--color-gray);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--color-dark-gray);
        }

        .vsh-loc-key-areas {
          font-size: 0.76rem;
          line-height: 1.5;
          color: var(--color-dark-gray);
        }

        .vsh-loc-card-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .vsh-loc-explore-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          background: var(--color-off-white);
          border: 1px solid var(--color-gray);
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-text);
          transition: background-color 0.2s ease, border-color 0.2s ease,
            color 0.2s ease;
        }

        .vsh-loc-explore-btn:hover {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: var(--color-white);
        }

        .vsh-loc-wa-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: #f3c15a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
          flex-shrink: 0;
          box-shadow: 0 3px 10px rgba(169, 1, 2, 0.2);
          transition: transform 0.2s ease;
        }

        .vsh-loc-wa-btn:hover {
          transform: translateY(-1px);
        }

        /* â”€â”€ Network Benefits Box â”€â”€ */
        .vsh-loc-network-box {
          padding: clamp(28px, 4vw, 40px);
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.25);
          margin-bottom: 56px;
        }

        .vsh-loc-network-title {
          text-align: center;
          font-size: clamp(1.35rem, 2.8vw, 1.9rem);
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 28px;
        }

        .vsh-loc-network-title span {
          color: var(--color-primary);
        }

        .vsh-loc-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .vsh-loc-benefit-card {
          padding: 20px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
        }

        .vsh-loc-benefit-icon {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: #f3c15a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
          margin-bottom: 12px;
        }

        .vsh-loc-benefit-card h3 {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 6px;
        }

        .vsh-loc-benefit-card p {
          font-size: 0.78rem;
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        /* â”€â”€ Location FAQ â”€â”€ */
        .vsh-loc-faq-section {
          max-width: 860px;
          margin: 0 auto;
        }

        .vsh-loc-faq-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .vsh-loc-faq-title {
          font-size: clamp(1.35rem, 2.8vw, 1.9rem);
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 8px;
        }

        .vsh-loc-faq-title span {
          color: var(--color-primary);
        }

        .vsh-loc-faq-sub {
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }

        .vsh-loc-faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .vsh-loc-faq-item {
          padding: 20px 22px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          background: var(--color-white);
        }

        .vsh-loc-faq-item h3 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 8px;
        }

        .vsh-loc-faq-icon {
          color: var(--color-primary);
          font-size: 1.15rem;
          flex-shrink: 0;
        }

        .vsh-loc-faq-item p {
          font-size: 0.84rem;
          line-height: 1.65;
          color: var(--color-text-muted);
          padding-left: 28px;
        }

        /* â”€â”€ Responsive â”€â”€ */
        @media (max-width: 1024px) {
          .vsh-loc-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vsh-loc-benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .vsh-loc-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .vsh-loc-benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .vsh-loc-benefit-card {
            padding: 14px 12px;
          }
          .vsh-loc-faq-item {
            padding: 16px;
          }
          .vsh-loc-faq-item p {
            padding-left: 0;
          }
        }
      `}</style>
    </>
  );
}
