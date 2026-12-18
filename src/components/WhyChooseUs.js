"use client";
import Link from "next/link";
import { MdLocalShipping, MdSearch, MdVerified } from "react-icons/md";

const trendingQueries = [
  { label: "vape shop hyderabad", href: "/#featured" },
  { label: "best vape shop in hyderabad", href: "/#featured" },
  { label: "vape shop near me hyderabad", href: "/locations" },
  { label: "buy vapes online hyderabad", href: "/#featured" },
  { label: "free vape delivery hyderabad", href: "/locations" },
  { label: "disposable vapes hyderabad", href: "/#featured" },
  { label: "iqos terea hyderabad", href: "/products/iqos-terea-amber" },
  { label: "iqos iluma hyderabad", href: "/products/iqos-iluma-i-prime-heated-tobacco-kit" },
  { label: "elfbar trio 40k hyderabad", href: "/products/elfbar-trio-40k-puffs-blueberry-ice" },
  { label: "elfbar bc5000 hyderabad", href: "/products/elfbar-bc5000-disposable-vape-grape-energy" },
  { label: "lost mary hyderabad", href: "/products/lost-mary-mt35000-turbo-pineapple-lime" },
  { label: "iget bar hyderabad", href: "/products/iget-10000-puffs-disposable-pod-device" },
  { label: "nasty vapes hyderabad", href: "/products/nasty-bolt-50k-hyper-puff-disposable-vape" },
  { label: "uwell caliburn hyderabad", href: "/products/uwell-caliburn-g3-pro-35w-dynamic-ui-screen" },
  { label: "vaporesso xros hyderabad", href: "/products/vaporesso-xros-3-mini-pod-kit-1000mah" },
  { label: "nic salts hyderabad", href: "/products/pod-salt-classic-tobacco-nic-salt-30ml-uk" },
  { label: "vape store banjara hills", href: "/locations/banjara-hills" },
  { label: "vape shop jubilee hills", href: "/locations/jubilee-hills" },
  { label: "vape delivery madhapur", href: "/locations/madhapur" },
  { label: "vape shop hitec city", href: "/locations/hitec-city" },
  { label: "vape delivery gachibowli", href: "/locations/gachibowli" },
  { label: "vape shop kondapur", href: "/locations/kondapur" },
  { label: "vape delivery secunderabad", href: "/locations/secunderabad" },
];

const deliveryZones = [
  {
    zone: "IT Corridor & West Hyderabad",
    areas:
      "HITEC City, Madhapur, Gachibowli, Kondapur, Financial District, Nanakramguda, and Kokapet",
  },
  {
    zone: "Central & Prime Neighborhoods",
    areas:
      "Banjara Hills, Jubilee Hills, Begumpet, Somajiguda, Ameerpet, and Himayatnagar",
  },
  {
    zone: "North, East & Residential Hubs",
    areas:
      "Kukatpally (KPHB), Miyapur, Secunderabad, Manikonda, Tolichowki, and Nallagandla",
  },
];

const productGuide = [
  {
    title: "1. Disposable Vapes",
    desc: "Pre-filled, draw-activated devices ranging from 5,000 to 35,000+ puffs with mesh-coil flavour clarity and Type-C charging.",
  },
  {
    title: "2. Refillable Pod Systems",
    desc: "Pocket-friendly pod kits from Uwell Caliburn, Vaporesso, and Voopoo built for consistent vapour and replaceable coils.",
  },
  {
    title: "3. Nicotine Salts & E-Liquids",
    desc: "Imported 20mg to 50mg nic salts and freebase juices from Nasty and Pod Salt for a smooth, balanced throat hit.",
  },
  {
    title: "4. IQOS ILUMA & TEREA Heated Tobacco",
    desc: "Original bladeless IQOS ILUMA kits and sealed TEREA stick cartons (Amber, Bronze, Purple Wave, Turquoise, Sun Pearl, Yellow, Zing Wave, Summer Wave, Silver).",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="guide-heading"
      className="vsh-guide-section"
    >
      <div className="container">
        <article className="vsh-guide-wrap">
          {/* Intro */}
          <header className="vsh-guide-header">
            <span className="vsh-guide-eyebrow">
              VSH Vape Shop Hyderabad Guide
            </span>
            <h2 id="guide-heading" className="vsh-guide-title">
              Your Complete Guide to Buying{" "}
              <span className="vsh-guide-highlight">Vapes in Hyderabad</span>
            </h2>
            <p className="vsh-guide-lead">
              <strong>VSH Vape Shop Hyderabad</strong> brings adult vapers
              direct access to sealed, manufacturer-verified disposable vapes,
              pod kits, nic salts, and replacement coils—backed by{" "}
              <strong>free same-day doorstep delivery</strong> across the city.
            </p>
          </header>

          {/* Trending Searches */}
          <nav
            aria-label="Popular vape searches in Hyderabad"
            className="vsh-guide-queries-box"
          >
            <h3 className="vsh-guide-subhead">
              <MdSearch aria-hidden="true" className="vsh-guide-subhead-icon" />
              <span>Popular Searches in Hyderabad</span>
            </h3>
            <ul className="vsh-guide-queries-list">
              {trendingQueries.map((q) => (
                <li key={q.label}>
                  <Link href={q.href} className="vsh-guide-query-pill">
                    <MdSearch aria-hidden="true" className="vsh-guide-pill-icon" />
                    <span>{q.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Compact 2-Column Editorial Grid */}
          <div className="vsh-guide-columns">
            {/* Left: Delivery Areas */}
            <div className="vsh-guide-block">
              <h3 className="vsh-guide-block-title">
                <MdLocalShipping
                  aria-hidden="true"
                  className="vsh-guide-block-icon"
                />
                <span>Free Express Delivery Across Hyderabad</span>
              </h3>
              <p className="vsh-guide-text">
                Skip multi-day courier delays. Our local Hyderabad dispatch
                delivers in unmarked, discreet packaging within 45 minutes to 2
                hours across major neighborhoods:
              </p>
              <ul className="vsh-guide-zone-list">
                {deliveryZones.map((item) => (
                  <li key={item.zone} className="vsh-guide-zone-item">
                    <strong>{item.zone}:</strong> {item.areas}.
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Product Types & Authenticity */}
            <div className="vsh-guide-block">
              <h3 className="vsh-guide-block-title">
                <MdVerified
                  aria-hidden="true"
                  className="vsh-guide-block-icon"
                />
                <span>What We Stock &amp; Quality Promise</span>
              </h3>
              <ul className="vsh-guide-prod-list">
                {productGuide.map((prod) => (
                  <li key={prod.title} className="vsh-guide-prod-item">
                    <h4>{prod.title}</h4>
                    <p>{prod.desc}</p>
                  </li>
                ))}
              </ul>
              <p className="vsh-guide-compliance">
                <strong>Authenticity &amp; 21+ Policy:</strong> Every device
                carries an official scratch-QR security label for online
                verification. Strictly for adults aged 21 and older.
              </p>
            </div>
          </div>
        </article>
      </div>

      <style>{`
        .vsh-guide-section {
          background-color: var(--color-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
        }

        .vsh-guide-wrap {
          max-width: 1020px;
          margin: 0 auto;
        }

        .vsh-guide-header {
          margin-bottom: 28px;
        }

        .vsh-guide-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-gold-dark);
          margin-bottom: 8px;
        }

        .vsh-guide-title {
          font-size: clamp(1.5rem, 3vw, 2.15rem);
          font-weight: 800;
          line-height: 1.22;
          color: var(--color-text);
          margin-bottom: 12px;
        }

        .vsh-guide-highlight {
          color: var(--color-primary);
        }

        .vsh-guide-lead {
          font-size: 0.9375rem;
          line-height: 1.7;
          color: var(--color-text-muted);
          max-width: 780px;
        }

        .vsh-guide-lead strong {
          color: var(--color-text);
          font-weight: 600;
        }

        /* ── Queries Pill Strip ── */
        .vsh-guide-queries-box {
          padding: 20px 22px;
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.22);
          margin-bottom: 28px;
        }

        .vsh-guide-subhead {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 12px;
        }

        .vsh-guide-subhead-icon {
          font-size: 1rem;
          color: var(--color-gold-dark);
        }

        .vsh-guide-queries-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vsh-guide-query-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 11px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          font-size: 0.74rem;
          font-weight: 500;
          color: var(--color-dark-gray);
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .vsh-guide-query-pill:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }

        .vsh-guide-pill-icon {
          font-size: 0.82rem;
          color: var(--color-gold);
          flex-shrink: 0;
        }

        /* ── 2-Column Editorial Content ── */
        .vsh-guide-columns {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(24px, 4vw, 44px);
          align-items: start;
        }

        .vsh-guide-block-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 12px;
        }

        .vsh-guide-block-icon {
          font-size: 1.15rem;
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .vsh-guide-text {
          font-size: 0.875rem;
          line-height: 1.65;
          color: var(--color-text-muted);
          margin-bottom: 14px;
        }

        .vsh-guide-zone-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .vsh-guide-zone-item {
          font-size: 0.84rem;
          line-height: 1.6;
          color: var(--color-dark-gray);
          padding-left: 12px;
          border-left: 2.5px solid var(--color-gold);
        }

        .vsh-guide-zone-item strong {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-guide-prod-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 14px;
        }

        .vsh-guide-prod-item h4 {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 3px;
        }

        .vsh-guide-prod-item p {
          font-size: 0.825rem;
          line-height: 1.55;
          color: var(--color-text-muted);
        }

        .vsh-guide-compliance {
          font-size: 0.8rem;
          line-height: 1.6;
          color: var(--color-dark-gray);
          padding: 12px 14px;
          border-radius: var(--radius-sm);
          background: rgba(166, 113, 21, 0.07);
          border-left: 3px solid var(--color-primary);
        }

        .vsh-guide-compliance strong {
          color: var(--color-primary);
        }

        /* ── Tablet & Mobile ── */
        @media (max-width: 820px) {
          .vsh-guide-columns {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 640px) {
          .vsh-guide-queries-box {
            padding: 16px 14px;
          }
          .vsh-guide-query-pill {
            font-size: 0.7rem;
            padding: 4px 9px;
          }
        }
      `}</style>
    </section>
  );
}
