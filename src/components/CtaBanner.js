"use client";
import Link from "next/link";
import {
  MdBolt,
  MdLocalShipping,
  MdLockOutline,
  MdVerified,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { useShop } from "@/context/ShopContext";

const perks = [
  { Icon: MdLocalShipping, label: "Free Delivery on All Orders" },
  { Icon: MdVerified, label: "100% QR-Verified Authentic" },
  { Icon: MdLockOutline, label: "Discreet Packaging & COD" },
];

export default function CtaBanner() {
  const { getWhatsappHref } = useShop();
  const waMessage = "Hi, I want to order from VSH Vape Shop Hyderabad";
  return (
    <section
      aria-labelledby="cta-heading"
      className="vsh-cta-section"
    >
      {/* Subtle Golden Ambient Glows */}
      <div aria-hidden="true" className="vsh-cta-glow-right" />
      <div aria-hidden="true" className="vsh-cta-glow-left" />

      <div className="container vsh-cta-inner">
        <div id="cta-banner-grid" className="vsh-cta-grid">
          {/* Left: SEO Copy & Trust Perks */}
          <div className="vsh-cta-content">
            <span className="vsh-cta-badge">
              <MdBolt aria-hidden="true" className="vsh-cta-badge-icon" />
              <span>Free 2-Hr Same-Day Delivery in Hyderabad</span>
            </span>

            <h2 id="cta-heading" className="vsh-cta-title">
              Order Authentic Vapes from{" "}
              <span className="vsh-cta-gold">Vape Shop Hyderabad</span>
            </h2>

            <p className="vsh-cta-desc">
              Buy 100% scratch-QR verified disposable vapes, pod systems, and
              nic salts online from <strong>VSH Vape Shop Hyderabad</strong>.
              Enjoy free doorstep delivery across Banjara Hills, Jubilee Hills,
              Madhapur, HITEC City, and Gachibowli with UPI or Cash on Delivery.
            </p>

            <ul
              className="vsh-cta-perks"
              aria-label="Order guarantees from VSH Vape Shop Hyderabad"
            >
              {perks.map((perk) => {
                const IconComponent = perk.Icon;
                return (
                  <li key={perk.label} className="vsh-cta-perk-pill">
                    <IconComponent
                      aria-hidden="true"
                      className="vsh-cta-perk-icon"
                    />
                    <span>{perk.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Action Card */}
          <div className="vsh-cta-actions-card">
            <p className="vsh-cta-actions-note">
              Instant confirmation in 2 minutes
            </p>

            <a
              href={getWhatsappHref(waMessage)}
              data-whatsapp-link
              data-whatsapp-text={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="vsh-cta-wa-btn"
              aria-label="Order vapes on WhatsApp from VSH Vape Shop Hyderabad"
            >
              <FaWhatsapp aria-hidden="true" className="vsh-cta-wa-icon" />
              <span>Order on WhatsApp</span>
            </a>

            <Link
              href="#featured"
              className="vsh-cta-browse-btn"
              aria-label="Browse featured vapes at VSH Vape Shop Hyderabad"
            >
              <span>Browse Vapes &amp; Pods</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .vsh-cta-section {
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 58%,
            #630101 100%
          );
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
          position: relative;
          overflow: hidden;
        }

        .vsh-cta-glow-right {
          position: absolute;
          top: -90px;
          right: -90px;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          border: 1.5px solid rgba(243, 193, 90, 0.2);
          background: radial-gradient(
            circle,
            rgba(166, 113, 21, 0.16) 0%,
            transparent 70%
          );
          pointer-events: none;
        }

        .vsh-cta-glow-left {
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          border: 1.5px solid rgba(243, 193, 90, 0.14);
          pointer-events: none;
        }

        .vsh-cta-inner {
          position: relative;
          z-index: 1;
        }

        .vsh-cta-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }

        .vsh-cta-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(243, 193, 90, 0.45);
          color: #f3c15a;
          border-radius: var(--radius-full);
          padding: 6px 14px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .vsh-cta-badge-icon {
          font-size: 0.95rem;
        }

        .vsh-cta-title {
          font-size: clamp(1.65rem, 3.6vw, 2.65rem);
          font-weight: 800;
          color: var(--color-white);
          line-height: 1.18;
          margin-bottom: 14px;
          letter-spacing: -0.015em;
        }

        .vsh-cta-gold {
          color: #f3c15a;
        }

        .vsh-cta-desc {
          font-size: 0.96rem;
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.7;
          max-width: 600px;
          margin-bottom: 22px;
        }

        .vsh-cta-desc strong {
          color: var(--color-white);
          font-weight: 700;
        }

        .vsh-cta-perks {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .vsh-cta-perk-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 13px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: var(--color-white);
          font-size: 0.78rem;
          font-weight: 500;
        }

        .vsh-cta-perk-icon {
          color: #f3c15a;
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        /* â”€â”€ Right Action Card â”€â”€ */
        .vsh-cta-actions-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 0;
          max-width: 100%;
          padding: 22px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(243, 193, 90, 0.35);
          backdrop-filter: blur(8px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
        }

        .vsh-cta-actions-note {
          font-size: 0.75rem;
          font-weight: 600;
          color: #f3c15a;
          text-align: center;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .vsh-cta-wa-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px 24px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-gold) 0%,
            #d49524 100%
          );
          color: var(--color-white);
          font-size: 0.9375rem;
          font-weight: 700;
          box-shadow: 0 6px 20px rgba(166, 113, 21, 0.4);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .vsh-cta-wa-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 26px rgba(166, 113, 21, 0.55);
        }

        .vsh-cta-wa-icon {
          font-size: 1.15rem;
        }

        .vsh-cta-browse-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.12);
          color: var(--color-white);
          border: 1.5px solid rgba(255, 255, 255, 0.45);
          font-size: 0.9rem;
          font-weight: 600;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .vsh-cta-browse-btn:hover {
          background: rgba(255, 255, 255, 0.22);
          transform: translateY(-1px);
        }

        /* â”€â”€ Tablet â”€â”€ */
        @media (max-width: 960px) {
          .vsh-cta-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .vsh-cta-desc {
            max-width: 100%;
          }
          .vsh-cta-actions-card {
            width: 100%;
            min-width: 0;
          }
        }

        /* â”€â”€ Mobile â”€â”€ */
        @media (max-width: 640px) {
          .vsh-cta-badge {
            font-size: 0.66rem;
            padding: 5px 11px;
          }
          .vsh-cta-desc {
            font-size: 0.875rem;
          }
          .vsh-cta-perk-pill {
            font-size: 0.72rem;
            padding: 6px 11px;
          }
          .vsh-cta-actions-card {
            padding: 16px;
          }
        }
      `}</style>
    </section>
  );
}
