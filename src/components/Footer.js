"use client";
import Link from "next/link";
import Image from "next/image";
import {
  MdAccessTime,
  MdBolt,
  MdChevronRight,
  MdLocalShipping,
  MdLocationOn,
  MdLockOutline,
  MdVerified,
  MdWarningAmber,
} from "react-icons/md";
import { FaAward, FaShieldAlt, FaWhatsapp } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { useShop } from "@/context/ShopContext";

const trustHighlights = [
  {
    Icon: MdLocalShipping,
    title: "Free Delivery on All Orders",
    subtitle: "Zero delivery fee across Hyderabad",
  },
  {
    Icon: MdBolt,
    title: "2-Hr Express Dispatch",
    subtitle: "Same-day doorstep delivery",
  },
  {
    Icon: MdVerified,
    title: "100% Original Products",
    subtitle: "QR-code & scratch-code verified",
  },
  {
    Icon: MdLockOutline,
    title: "100% Discreet Packaging",
    subtitle: "UPI, Card & Cash on Delivery",
  },
];

const categoryLinks = [
  { label: "IQOS ILUMA & TEREA Sticks", href: "/#featured" },
  { label: "Disposable Vapes Hyderabad", href: "/#featured" },
  { label: "Smart Screen Vapes", href: "/#featured" },
  { label: "Refillable Pod Systems", href: "/#featured" },
  { label: "Nicotine Salts & E-Liquids", href: "/#featured" },
  { label: "Vape Mods & Starter Kits", href: "/#featured" },
  { label: "Replacement Coils & Pods", href: "/#featured" },
];

const hyderabadAreas = [
  { label: "Vape Shop in Banjara Hills", href: "/locations/banjara-hills" },
  { label: "Vape Delivery Jubilee Hills", href: "/locations/jubilee-hills" },
  { label: "Vape Store in Madhapur", href: "/locations/madhapur" },
  { label: "Vape Delivery HITEC City", href: "/locations/hitec-city" },
  { label: "Vape Shop in Gachibowli", href: "/locations/gachibowli" },
  { label: "Vape Delivery Kondapur", href: "/locations/kondapur" },
];

const officialBrands = [
  { name: "IQOS TEREA", href: "/#featured" },
  { name: "Elfbar", href: "/#featured" },
  { name: "Lost Mary", href: "/#featured" },
  { name: "Nasty", href: "/#featured" },
  { name: "IGET", href: "/#featured" },
  { name: "Uwell Caliburn", href: "/#featured" },
  { name: "Vaporesso", href: "/#featured" },
  { name: "Geekvape", href: "/#featured" },
  { name: "Voopoo", href: "/#featured" },
  { name: "SMOK", href: "/#featured" },
  { name: "Bang Box", href: "/#featured" },
  { name: "Pod Salt", href: "/#featured" },
];

const localKeywords = [
  { tag: "#vapeshophyderabad", href: "/#featured" },
  { tag: "#vapestoreinhyderabad", href: "/#why-us" },
  { tag: "#buyvapeshyderabad", href: "/#featured" },
  { tag: "#disposablevapeshyderabad", href: "/#featured" },
  { tag: "#vapedeliveryhyderabad", href: "/locations" },
  { tag: "#vapeshopnearmehyderabad", href: "/locations" },
  { tag: "#vapeshopbanjarahills", href: "/locations/banjara-hills" },
  { tag: "#vapeshopjubileehills", href: "/locations/jubilee-hills" },
  { tag: "#vapeshopmadhapur", href: "/locations/madhapur" },
  { tag: "#vapeshophiteccity", href: "/locations/hitec-city" },
  { tag: "#vapeshopgachibowli", href: "/locations/gachibowli" },
  { tag: "#vapeshopkondapur", href: "/locations/kondapur" },
  { tag: "#elfbarbc5000hyderabad", href: "/products/elfbar-bc5000-disposable-vape-grape-energy" },
  { tag: "#lostmaryhyderabad", href: "/products/lost-mary-mt35000-turbo-pineapple-lime" },
  { tag: "#nastyvapeshyderabad", href: "/products/nasty-bolt-50k-hyper-puff-disposable-vape" },
  { tag: "#uwellcaliburnhyderabad", href: "/products/uwell-caliburn-g3-pro-35w-dynamic-ui-screen" },
  { tag: "#vaporessohyderabad", href: "/products/vaporesso-xros-3-mini-pod-kit-1000mah" },
  { tag: "#igetbarhyderabad", href: "/products/iget-10000-puffs-disposable-pod-device" },
  { tag: "#nicsaltshyderabad", href: "/products/pod-salt-classic-tobacco-nic-salt-30ml-uk" },
  { tag: "#iqostereahyderabad", href: "/products/iqos-terea-amber" },
  { tag: "#iqosilumahyderabad", href: "/products/iqos-iluma-i-prime-heated-tobacco-kit" },
  { tag: "#vapebloghyderabad", href: "/blog" },
  { tag: "#freedeliveryvapehyderabad", href: "/locations" },
  { tag: "#samedayvapedeliveryhyderabad", href: "/locations" },
  { tag: "#cashondeliveryvapehyderabad", href: "/#faqs" },
];

export default function Footer() {
  const year = 2026;
  const { siteContact, getWhatsappHref } = useShop();
  const waOrderMsg = "Hi, I want to order from VSH Vape Shop Hyderabad";
  const waDirectMsg = "Hi, I want to order vapes in Hyderabad";
  const waSupportMsg = "Hi, I need support from VSH Vape Shop Hyderabad";

  return (
    <footer
      id="contact"
      role="contentinfo"
      className="vsh-footer"
    >
      <div className="container">
        <h2 className="vsh-sr-only">
          VSH Vape Shop Hyderabad — Store Information, Delivery Areas, Brands
          &amp; Support
        </h2>

        {/* â”€â”€ Trust & Delivery Highlights Strip â”€â”€ */}
        <section
          aria-label="VSH Vape Shop Hyderabad service guarantees"
          className="vsh-footer-trust-strip"
        >
          <ul className="vsh-footer-trust-grid">
            {trustHighlights.map((item) => {
              const IconComponent = item.Icon;
              return (
                <li key={item.title} className="vsh-footer-trust-card">
                  <span aria-hidden="true" className="vsh-footer-trust-icon-box">
                    <IconComponent className="vsh-footer-trust-icon" />
                  </span>
                  <div>
                    <h3 className="vsh-footer-trust-title">{item.title}</h3>
                    <p className="vsh-footer-trust-sub">{item.subtitle}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* â”€â”€ Main 4-Column Store Directory â”€â”€ */}
        <div className="vsh-footer-grid">
          {/* Column 1: Flagship Store Card + Local NAP */}
          <div className="vsh-footer-brand-card">
            <div className="vsh-footer-brand-top">
              <Link
                href="/"
                aria-label="VSH Vape Shop Hyderabad — Home"
                className="vsh-footer-logo-link"
              >
                <Image
                  src="/VSH Vape Shop Hyderabad Logo.png?v=2"
                  alt="VSH Vape Shop Hyderabad Logo"
                  width={220}
                  height={64}
                  unoptimized
                  className="vsh-footer-logo"
                />
              </Link>

              <span className="vsh-footer-verified-badge">
                <FaAward aria-hidden="true" />
                <span>#1 Vape Shop Hyderabad</span>
              </span>
            </div>

            <p className="vsh-footer-desc">
              <strong className="vsh-footer-brand-name">
                VSH Vape Shop Hyderabad
              </strong>{" "}
              is Hyderabad&apos;s premier destination to buy original disposable
              vapes, pod systems, nic salts, and replacement coils online with
              100% discreet packaging and <strong>free delivery</strong> on all
              orders.
            </p>

            <address className="vsh-footer-address">
              <div className="vsh-footer-info-row">
                <MdLocationOn
                  aria-hidden="true"
                  className="vsh-footer-info-icon"
                />
                <span>
                  Serving Hyderabad, Telangana — Banjara
                  Hills, Jubilee Hills, Madhapur, HITEC City, Gachibowli &amp;
                  All Areas
                </span>
              </div>

              <a
                href={getWhatsappHref(waOrderMsg)}
                data-whatsapp-link
                data-whatsapp-text={waOrderMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="vsh-footer-info-row vsh-footer-wa-link"
                aria-label="Chat and order on WhatsApp with VSH Vape Shop Hyderabad"
              >
                <FaWhatsapp
                  aria-hidden="true"
                  className="vsh-footer-info-icon"
                />
                <span>
                  WhatsApp: <span data-phone>{siteContact.phone}</span> (Instant
                  Order)
                </span>
              </a>

              <div className="vsh-footer-info-row">
                <MdAccessTime
                  aria-hidden="true"
                  className="vsh-footer-info-icon"
                />
                <time dateTime="Mo-Su 10:00-23:30">
                  10:00 AM – 11:30 PM (Open All 7 Days)
                </time>
              </div>
            </address>

            <a
              href={getWhatsappHref(waDirectMsg)}
              data-whatsapp-link
              data-whatsapp-text={waDirectMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="vsh-footer-cta-btn"
              aria-label="Order vapes on WhatsApp now"
            >
              <FaWhatsapp aria-hidden="true" className="vsh-footer-cta-icon" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Column 2: Vape Categories */}
          <nav aria-label="Vape Categories" className="vsh-footer-col">
            <h3 className="vsh-footer-heading">Vape Categories</h3>
            <ul className="vsh-footer-list">
              {categoryLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="vsh-footer-nav-link">
                    <MdChevronRight
                      aria-hidden="true"
                      className="vsh-footer-chevron"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Hyderabad Express Delivery Areas */}
          <nav
            aria-label="Hyderabad Express Delivery Areas"
            className="vsh-footer-col"
          >
            <h3 className="vsh-footer-heading">Hyderabad Express Areas</h3>
            <ul className="vsh-footer-list">
              {hyderabadAreas.map((area) => (
                <li key={area.label}>
                  <Link href={area.href} className="vsh-footer-nav-link">
                    <MdChevronRight
                      aria-hidden="true"
                      className="vsh-footer-chevron"
                    />
                    <span>{area.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Official Brands & Payments */}
          <div className="vsh-footer-col">
            <h3 className="vsh-footer-heading">Official Brands In-Store</h3>
            <ul
              className="vsh-footer-brands-list"
              aria-label="Official vape brands stocked at VSH Vape Shop Hyderabad"
            >
              {officialBrands.map((brand) => (
                <li key={brand.name}>
                  <Link href={brand.href} className="vsh-footer-brand-pill">
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="vsh-footer-payment-box">
              <span className="vsh-footer-payment-label">
                <FaShieldAlt
                  aria-hidden="true"
                  className="vsh-footer-payment-icon"
                />
                <span>Accepted Payments</span>
              </span>
              <p className="vsh-footer-payment-methods">
                UPI • Credit / Debit Cards • Cash on Delivery (COD)
              </p>
            </div>

            <a
              href={getWhatsappHref(waSupportMsg)}
              data-whatsapp-link
              data-whatsapp-text={waSupportMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="vsh-footer-support-link"
            >
              <span>Live WhatsApp Support</span>
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* â”€â”€ Popular Searches & Local SEO Keywords â”€â”€ */}
        <section
          aria-label="Popular searches and local SEO keywords for Vape Shop Hyderabad"
          className="vsh-footer-keywords-section"
        >
          <h3 className="vsh-footer-keywords-title">
            Popular Searches &amp; Local Keywords in Hyderabad
          </h3>
          <ul className="vsh-footer-keywords-list">
            {localKeywords.map((kw) => (
              <li key={kw.tag}>
                <Link href={kw.href} className="vsh-footer-keyword-pill">
                  {kw.tag}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* â”€â”€ Age Warning (21+ ONLY) â”€â”€ */}
        <aside
          role="note"
          aria-label="Age restriction and nicotine health warning"
          className="vsh-footer-warning"
        >
          <MdWarningAmber
            aria-hidden="true"
            className="vsh-footer-warning-icon"
          />
          <p className="vsh-footer-warning-text">
            <strong>AGE WARNING (21+ ONLY):</strong> Nicotine is an addictive
            chemical. Electronic cigarettes, pod systems, and vape e-liquids are
            strictly for adult smokers and existing vapers aged 21 and older.
            Not intended for use by non-smokers, pregnant or nursing women, or
            individuals with heart conditions. Keep out of reach of children and
            pets.
          </p>
        </aside>

        {/* â”€â”€ Bottom Copyright & Legal Bar â”€â”€ */}
        <div className="vsh-footer-bottom">
          <p className="vsh-footer-copyright">
            &copy; {year} <strong>VSH Vape Shop Hyderabad</strong>. All rights
            reserved.
          </p>

          <nav
            aria-label="Footer legal and quick links"
            className="vsh-footer-bottom-links"
          >
            <Link href="/#awareness" className="vsh-footer-bottom-link">
              Vaping Awareness &amp; Laws
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <Link href="/locations" className="vsh-footer-bottom-link">
              Locations
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <Link href="/blog" className="vsh-footer-bottom-link">
              Blog
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <Link href="/#faqs" className="vsh-footer-bottom-link">
              FAQs
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <Link href="/#featured" className="vsh-footer-bottom-link">
              Shop Vapes
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <Link href="/sitemap" className="vsh-footer-bottom-link">
              Sitemap
            </Link>
            <span aria-hidden="true" className="vsh-footer-bottom-sep">
              &bull;
            </span>
            <span className="vsh-footer-bottom-loc">
              Hyderabad, Telangana
            </span>
          </nav>
        </div>
      </div>

      <style>{`
        .vsh-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .vsh-footer {
          background: linear-gradient(180deg, #fdf7f5 0%, #ffffff 42%, #fffaf5 100%);
          color: var(--color-dark-gray);
          position: relative;
        }

        .vsh-footer-accent-bar {
          height: 4px;
          width: 100%;
          background: linear-gradient(
            90deg,
            var(--color-primary) 0%,
            var(--color-gold) 50%,
            var(--color-primary) 100%
          );
        }

        /* â”€â”€ Trust Strip â”€â”€ */
        .vsh-footer-trust-strip {
          padding: clamp(28px, 4vw, 44px) 0 0;
        }

        .vsh-footer-trust-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .vsh-footer-trust-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 18px;
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.22);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 10px rgba(169, 1, 2, 0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease,
            border-color 0.25s ease;
        }

        .vsh-footer-trust-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-gold);
          box-shadow: 0 6px 20px rgba(166, 113, 21, 0.12);
        }

        .vsh-footer-trust-icon-box {
          width: 42px;
          height: 42px;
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
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(169, 1, 2, 0.2);
        }

        .vsh-footer-trust-icon {
          font-size: 1.25rem;
        }

        .vsh-footer-trust-title {
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--color-text);
          line-height: 1.3;
          margin-bottom: 2px;
        }

        .vsh-footer-trust-sub {
          font-size: 0.74rem;
          color: var(--color-text-muted);
          line-height: 1.4;
        }

        /* â”€â”€ Main 4-Column Grid â”€â”€ */
        .vsh-footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 1.05fr 1.15fr;
          gap: clamp(28px, 4vw, 44px);
          padding: clamp(32px, 5vw, 48px) 0 40px;
          border-bottom: 1px solid rgba(166, 113, 21, 0.2);
          align-items: start;
        }

        .vsh-footer-brand-card {
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.26);
          border-top: 3px solid var(--color-primary);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: 0 6px 24px rgba(169, 1, 2, 0.05);
        }

        .vsh-footer-brand-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 16px;
        }

        .vsh-footer-logo-link {
          display: inline-block;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid rgba(166, 113, 21, 0.35);
          box-shadow: var(--shadow-sm);
        }

        .vsh-footer-logo {
          object-fit: contain;
          height: 62px;
          width: auto;
          display: block;
        }

        .vsh-footer-verified-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          background: rgba(166, 113, 21, 0.1);
          border: 1px solid rgba(166, 113, 21, 0.35);
          color: var(--color-gold-dark);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.03em;
        }

        .vsh-footer-desc {
          font-size: 0.84rem;
          line-height: 1.7;
          color: var(--color-text-muted);
          margin-bottom: 18px;
        }

        .vsh-footer-brand-name {
          color: var(--color-primary);
          font-weight: 700;
        }

        .vsh-footer-address {
          font-style: normal;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 18px;
        }

        .vsh-footer-info-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.8125rem;
          line-height: 1.5;
          color: var(--color-dark-gray);
        }

        .vsh-footer-info-icon {
          color: var(--color-gold);
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .vsh-footer-wa-link {
          color: var(--color-primary);
          font-weight: 600;
          transition: color 0.2s ease;
        }

        .vsh-footer-wa-link:hover {
          color: var(--color-gold-dark);
          text-decoration: underline;
        }

        .vsh-footer-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 11px 18px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          box-shadow: 0 4px 14px rgba(169, 1, 2, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .vsh-footer-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(169, 1, 2, 0.35);
        }

        .vsh-footer-cta-icon {
          font-size: 1.05rem;
          color: #f3c15a;
        }

        /* â”€â”€ Navigation Columns â”€â”€ */
        .vsh-footer-col {
          padding-top: 6px;
        }

        .vsh-footer-heading {
          font-size: 0.8125rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-primary);
          margin-bottom: 18px;
          padding-bottom: 10px;
          position: relative;
        }

        .vsh-footer-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 36px;
          height: 2.5px;
          background: linear-gradient(
            90deg,
            var(--color-gold),
            var(--color-gold-light)
          );
          border-radius: 2px;
        }

        .vsh-footer-list {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .vsh-footer-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--color-dark-gray);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .vsh-footer-nav-link:hover {
          color: var(--color-primary);
          transform: translateX(4px);
        }

        .vsh-footer-chevron {
          color: var(--color-gold);
          font-size: 1rem;
          flex-shrink: 0;
        }

        /* â”€â”€ Brands & Payment Box â”€â”€ */
        .vsh-footer-brands-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }

        .vsh-footer-brand-pill {
          display: inline-block;
          padding: 5px 12px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-dark-gray);
          background-color: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-sm);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
          transition: border-color 0.2s ease, color 0.2s ease,
            background-color 0.2s ease, transform 0.2s ease;
        }

        .vsh-footer-brand-pill:hover {
          border-color: var(--color-gold);
          color: var(--color-primary);
          background-color: #fff9f2;
          transform: translateY(-1px);
        }

        .vsh-footer-payment-box {
          padding: 12px 14px;
          border-radius: var(--radius-sm);
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.22);
          margin-bottom: 16px;
        }

        .vsh-footer-payment-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-gold-dark);
          margin-bottom: 4px;
        }

        .vsh-footer-payment-icon {
          color: var(--color-primary);
          font-size: 0.85rem;
        }

        .vsh-footer-payment-methods {
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--color-text-muted);
          line-height: 1.4;
        }

        .vsh-footer-support-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-primary);
          transition: color 0.2s ease;
        }

        .vsh-footer-support-link:hover {
          color: var(--color-gold-dark);
          text-decoration: underline;
        }

        /* â”€â”€ Popular Searches / Local Keywords â”€â”€ */
        .vsh-footer-keywords-section {
          padding: 26px 0;
          border-bottom: 1px solid rgba(166, 113, 21, 0.2);
        }

        .vsh-footer-keywords-title {
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-primary);
          margin-bottom: 14px;
        }

        .vsh-footer-keywords-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vsh-footer-keyword-pill {
          display: inline-block;
          padding: 5px 11px;
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--color-dark-gray);
          background-color: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-full);
          transition: border-color 0.2s ease, color 0.2s ease,
            background-color 0.2s ease;
        }

        .vsh-footer-keyword-pill:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
          background-color: #fff6f6;
        }

        /* â”€â”€ Age Warning â”€â”€ */
        .vsh-footer-warning {
          margin: 26px 0;
          padding: 16px 20px;
          background: rgba(166, 113, 21, 0.06);
          border: 1px solid rgba(166, 113, 21, 0.45);
          border-left: 4px solid var(--color-primary);
          border-radius: var(--radius-md);
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .vsh-footer-warning-icon {
          color: var(--color-gold-dark);
          font-size: 1.35rem;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .vsh-footer-warning-text {
          font-size: 0.78rem;
          line-height: 1.65;
          color: var(--color-dark-gray);
        }

        .vsh-footer-warning-text strong {
          color: var(--color-primary);
          font-weight: 700;
        }

        /* â”€â”€ Bottom Bar â”€â”€ */
        .vsh-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 18px 0 26px;
          border-top: 1px solid rgba(166, 113, 21, 0.2);
        }

        .vsh-footer-copyright {
          font-size: 0.8125rem;
          color: var(--color-text-muted);
        }

        .vsh-footer-copyright strong {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-footer-bottom-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .vsh-footer-bottom-link {
          color: var(--color-dark-gray);
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .vsh-footer-bottom-link:hover {
          color: var(--color-primary);
        }

        .vsh-footer-bottom-sep {
          color: var(--color-gold);
        }

        .vsh-footer-bottom-loc {
          color: var(--color-gold-dark);
          font-weight: 600;
        }

        /* â”€â”€ Responsive Breakpoints â”€â”€ */
        @media (max-width: 1120px) {
          .vsh-footer-trust-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vsh-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px;
          }
        }

        @media (max-width: 640px) {
          .vsh-footer-trust-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .vsh-footer-trust-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            padding: 14px 12px;
          }
          .vsh-footer-trust-icon-box {
            width: 36px;
            height: 36px;
          }
          .vsh-footer-trust-icon {
            font-size: 1.05rem;
          }
          .vsh-footer-trust-title {
            font-size: 0.76rem;
          }
          .vsh-footer-trust-sub {
            font-size: 0.68rem;
          }
          .vsh-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 16px;
            padding: 24px 0 28px;
          }
          .vsh-footer-brand-card {
            grid-column: 1 / -1;
            padding: 18px;
          }
          .vsh-footer-grid > .vsh-footer-col:last-child {
            grid-column: 1 / -1;
          }
          .vsh-footer-nav-link {
            font-size: 0.8rem;
          }
          .vsh-footer-warning {
            padding: 14px 16px;
          }
          .vsh-footer-bottom {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .vsh-footer-bottom-links {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
