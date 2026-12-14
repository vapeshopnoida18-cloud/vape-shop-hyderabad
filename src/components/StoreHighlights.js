"use client";
import Link from "next/link";
import {
  MdBolt,
  MdCheckCircleOutline,
  MdLocalShipping,
  MdVerifiedUser,
} from "react-icons/md";
import { FaAward } from "react-icons/fa";
import { useShop } from "@/context/ShopContext";

const highlights = [
  {
    Icon: MdLocalShipping,
    title: "Free 2-Hr Delivery",
    desc: "Free express delivery across Hyderabad",
  },
  {
    Icon: MdVerifiedUser,
    title: "100% Genuine QR",
    desc: "Scratch & verify product authenticity",
  },
  {
    Icon: MdBolt,
    title: "Instant UPI & COD",
    desc: "Fast, secure & hassle-free checkout",
  },
  {
    Icon: MdCheckCircleOutline,
    title: "21+ Adults Only",
    desc: "Trusted Vape Shop Hyderabad store",
  },
];

export default function StoreHighlights() {
  const { siteContact, getWhatsappHref } = useShop();
  const waMessage = "Hi, I want to order from VSH Vape Shop Hyderabad";
  return (
    <section
      id="about"
      aria-labelledby="highlights-heading"
      className="vsh-highlights-section"
    >
      <div className="container">
        <div className="vsh-highlights-grid">
          {/* Left Column: SEO Intro Copy */}
          <div className="vsh-highlights-copy">
            <span className="vsh-highlights-badge">
              <FaAward aria-hidden="true" className="vsh-highlights-badge-icon" />
              <span>Vape Shop Hyderabad</span>
            </span>

            <h1 id="highlights-heading" className="vsh-highlights-title">
              Vape Shop Hyderabad —{" "}
              <span className="vsh-highlights-gold">
                100% Authentic Vapes
              </span>{" "}
              &amp; Free Express Delivery
            </h1>

            <p className="vsh-highlights-desc">
              Looking for the best{" "}
              <strong className="vsh-highlights-strong">
                Vape Shop Hyderabad
              </strong>
              ? Order genuine scratch-QR verified disposable vapes, pod systems,
              IQOS ILUMA, and premium e-liquids directly from{" "}
              <Link href="/#featured" className="vsh-highlights-strong">
                VSH Vape Shop Hyderabad
              </Link>
              . Enjoy free same-day doorstep delivery + Cash on Delivery across{" "}
              <Link href="/locations/banjara-hills" className="vsh-highlights-strong">
                Banjara Hills
              </Link>
              ,{" "}
              <Link href="/locations/jubilee-hills" className="vsh-highlights-strong">
                Jubilee Hills
              </Link>
              ,{" "}
              <Link href="/locations/madhapur" className="vsh-highlights-strong">
                Madhapur
              </Link>
              ,{" "}
              <Link href="/locations/hitec-city" className="vsh-highlights-strong">
                HITEC City
              </Link>
              ,{" "}
              <Link href="/locations/gachibowli" className="vsh-highlights-strong">
                Gachibowli
              </Link>
              , and{" "}
              <Link href="/locations" className="vsh-highlights-strong">
                all Hyderabad delivery areas
              </Link>
              .
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
              <Link href="/#featured" className="btn btn-primary btn-sm">
                Shop Best Selling Vapes
              </Link>
              <a
                href={getWhatsappHref(waMessage)}
                data-whatsapp-link
                data-whatsapp-text={waMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                Order on WhatsApp (<span data-phone>{siteContact.phone}</span>)
              </a>
            </div>
          </div>

          {/* Right Column: 2x2 Minimal Feature Cards */}
          <ul
            className="vsh-highlights-cards"
            aria-label="Key benefits of ordering from VSH Vape Shop Hyderabad"
          >
            {highlights.map((item) => {
              const IconComponent = item.Icon;
              return (
                <li key={item.title} className="vsh-highlight-card">
                  <span aria-hidden="true" className="vsh-highlight-icon-box">
                    <IconComponent className="vsh-highlight-icon" />
                  </span>
                  <div className="vsh-highlight-text">
                    <h3 className="vsh-highlight-card-title">{item.title}</h3>
                    <p className="vsh-highlight-card-desc">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <style>{`
        .vsh-highlights-section {
          background-color: var(--color-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
        }

        .vsh-highlights-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }

        .vsh-highlights-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 18px;
          box-shadow: 0 3px 10px rgba(169, 1, 2, 0.18);
        }

        .vsh-highlights-badge-icon {
          color: #f3c15a;
          font-size: 0.85rem;
        }

        .vsh-highlights-title {
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-weight: 800;
          line-height: 1.2;
          color: var(--color-text);
          margin-bottom: 16px;
          letter-spacing: -0.015em;
        }

        .vsh-highlights-gold {
          color: var(--color-gold);
        }

        .vsh-highlights-desc {
          font-size: 0.95rem;
          line-height: 1.75;
          color: var(--color-text-muted);
          max-width: 540px;
        }

        .vsh-highlights-strong {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-highlights-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .vsh-highlight-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 16px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.22s ease, border-color 0.22s ease,
            box-shadow 0.22s ease;
        }

        .vsh-highlight-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-gold);
          box-shadow: 0 6px 20px rgba(166, 113, 21, 0.1);
        }

        .vsh-highlight-icon-box {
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
          box-shadow: 0 3px 10px rgba(169, 1, 2, 0.18);
        }

        .vsh-highlight-icon {
          font-size: 1.2rem;
        }

        .vsh-highlight-text {
          min-width: 0;
        }

        .vsh-highlight-card-title {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-text);
          line-height: 1.3;
          margin-bottom: 3px;
        }

        .vsh-highlight-card-desc {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          line-height: 1.4;
        }

        /* ── Tablet ── */
        @media (max-width: 960px) {
          .vsh-highlights-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .vsh-highlights-desc {
            max-width: 100%;
          }
        }

        /* ── Mobile (2x2 cards) ── */
        @media (max-width: 640px) {
          .vsh-highlights-cards {
            gap: 10px;
          }
          .vsh-highlight-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            padding: 14px 12px;
          }
          .vsh-highlight-icon-box {
            width: 36px;
            height: 36px;
          }
          .vsh-highlight-icon {
            font-size: 1.05rem;
          }
          .vsh-highlight-card-title {
            font-size: 0.78rem;
          }
          .vsh-highlight-card-desc {
            font-size: 0.69rem;
          }
        }
      `}</style>
    </section>
  );
}
