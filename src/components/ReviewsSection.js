"use client";
import { useState } from "react";
import {
  MdExpandLess,
  MdExpandMore,
  MdStar,
  MdVerified,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

const reviews = [
  {
    name: "Rahul M.",
    area: "Banjara Hills, Road No. 12",
    product: "Elfbar BC5000",
    time: "Yesterday",
    rating: 5,
    text: "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in Banjara Hills by 4:35 PM with free delivery. Scanned the QR code on the box and it verified 100% genuine on the official brand site. Best vape shop in Hyderabad!",
  },
  {
    name: "Arjun K.",
    area: "Jubilee Hills, Road No. 36",
    product: "Uwell Caliburn G3 Pro",
    time: "2 days ago",
    rating: 5,
    text: "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered free within 2 hours to Jubilee Hills. The support team answered my pod resistance questions quickly.",
  },
  {
    name: "Vikram S.",
    area: "Madhapur, Ayyappa Society",
    product: "Lost Mary MT35000",
    time: "3 days ago",
    rating: 5,
    text: "Loved the variety of devices in stock at VSH Vape Shop Hyderabad. The Lost Mary has great flavour and the smart screen keeps track of e-liquid levels. Free delivery in Madhapur took under 90 minutes.",
  },
  {
    name: "Priya N.",
    area: "Gachibowli, DLF Cyber City",
    product: "Nasty Bolt 50K",
    time: "4 days ago",
    rating: 5,
    text: "Living in Gachibowli usually means waiting 24–48 hours for online orders, but Vape Shop Hyderabad got it to my apartment the exact same evening with zero delivery fee. 100% authentic and discreet.",
  },
  {
    name: "Rohan D.",
    area: "HITEC City, Mindspace",
    product: "Geekvape B60 Aegis Boost",
    time: "5 days ago",
    rating: 5,
    text: "The Geekvape B60 kit is super solid. Scratch-and-verify hologram was intact and genuine. Instant UPI payment and quick WhatsApp tracking made ordering vapes in Hyderabad effortless.",
  },
  {
    name: "Sneha B.",
    area: "Kondapur, Botanical Garden Rd",
    product: "Pod Salt UK Nic Salts",
    time: "6 days ago",
    rating: 5,
    text: "Finding original imported UK nicotine salts in Hyderabad was tough until I found VSH. Fresh batch, smooth 20mg throat hit, and free doorstep delivery in Kondapur in under 2 hours.",
  },
  {
    name: "Karthik R.",
    area: "Kukatpally, KPHB Phase 3",
    product: "IGET Bar Plus",
    time: "1 week ago",
    rating: 5,
    text: "Ordered two IGET Bar Plus flavours with Cash on Delivery in Kukatpally. Both sealed with original QR codes and delivered the same afternoon with free shipping. Reliable vape store in Hyderabad.",
  },
  {
    name: "Anjali P.",
    area: "Begumpet, Prakash Nagar",
    product: "Vaporesso XROS 4",
    time: "1 week ago",
    rating: 5,
    text: "Switched to Vaporesso XROS 4 from VSH Vape Shop Hyderabad after getting a fake pod elsewhere. Original sealed box, extra replacement pods in stock, and super polite delivery.",
  },
  {
    name: "Siddharth V.",
    area: "Secunderabad, Sainikpuri",
    product: "Elfbar TE6000",
    time: "1 week ago",
    rating: 5,
    text: "Even in Sainikpuri, Secunderabad, I got same-day free delivery on my Elfbar TE6000 Peach Ice. Authentic product and exact pricing without any hidden charges.",
  },
  {
    name: "Meera T.",
    area: "Manikonda, Puppalaguda",
    product: "Voopoo Argus P2",
    time: "2 weeks ago",
    rating: 5,
    text: "Best place to buy vapes online in Hyderabad. Ordered the Voopoo Argus P2 along with Dinner Lady nic salt. Everything arrived in discreet packaging within 2 hours.",
  },
  {
    name: "Aditya G.",
    area: "Financial District, Nanakramguda",
    product: "Lost Mary OS5000",
    time: "2 weeks ago",
    rating: 5,
    text: "Quick WhatsApp confirmation and free delivery right to my office gate in Financial District. The Strawberry Ice Lost Mary tastes super clean and verified genuine online.",
  },
  {
    name: "Neha C.",
    area: "Somajiguda, Raj Bhavan Rd",
    product: "Nasty Cushman Mango",
    time: "2 weeks ago",
    rating: 5,
    text: "Authentic Nasty e-liquids are hard to find in Hyderabad, and VSH always has fresh stock. Fast UPI checkout and 100% original bottles every single time.",
  },
  {
    name: "Farhan A.",
    area: "Tolichowki, Shaikpet",
    product: "SMOK Nord 5",
    time: "3 weeks ago",
    rating: 5,
    text: "Ordered SMOK Nord 5 plus extra RPM3 coils. Support helped me pick the right coil resistance on WhatsApp. Free COD delivery in Tolichowki within 90 minutes.",
  },
  {
    name: "Divya K.",
    area: "Miyapur, Bollaram Rd",
    product: "Elfbar BC5000",
    time: "3 weeks ago",
    rating: 5,
    text: "Very impressed with VSH Vape Shop Hyderabad. Zero delivery charges, genuine scratch-code Elfbar, and completely private packaging. Definitely my regular store now.",
  },
  {
    name: "Varun P.",
    area: "Ameerpet, SR Nagar",
    product: "Uwell Caliburn A3S",
    time: "3 weeks ago",
    rating: 5,
    text: "Great starter pod kit recommendation from the VSH team. Caliburn A3S works flawlessly and the nic salt flavour is spot on. Same-day delivery in Ameerpet.",
  },
  {
    name: "Isha M.",
    area: "Kokapet, Neopolis",
    product: "Bang Box 30000",
    time: "1 month ago",
    rating: 5,
    text: "Ordered the Bang Box 30000 puffs to Kokapet. Super fast express dispatch, zero delivery fee, and verified authentic. Hands down the #1 vape shop in Hyderabad.",
  },
  {
    name: "Nikhil J.",
    area: "Nallagandla, Tellapur",
    product: "Vaporesso Luxe Q2",
    time: "1 month ago",
    rating: 5,
    text: "Even out in Nallagandla I received same-day free delivery. Sealed Vaporesso Luxe Q2 kit with genuine QR code. Smooth experience from WhatsApp order to doorstep.",
  },
  {
    name: "Pooja R.",
    area: "Himayatnagar, Liberty",
    product: "IGET Moon K5000",
    time: "1 month ago",
    rating: 5,
    text: "Loved the flavours available at Vape Shop Hyderabad. Ordered IGET Moon and Pod Salt juice–both arrived in 1 hour in Himayatnagar with discreet packaging.",
  },
  {
    name: "Tarun B.",
    area: "Abids, Nampally",
    product: "Elfbar Pi9000",
    time: "1 month ago",
    rating: 5,
    text: "Tried VSH on a friend's recommendation and was blown away by the speed. Free delivery to Abids in 55 minutes and 100% genuine product.",
  },
  {
    name: "Sana H.",
    area: "Kothaguda, Kondapur",
    product: "Lost Mary BM5000",
    time: "1 month ago",
    rating: 5,
    text: "Consistent quality, genuine stock, and free delivery on every order. VSH is easily the most trustworthy vape shop in Hyderabad.",
  },
];

function StarRow() {
  return (
    <span className="vsh-rev-stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <MdStar key={idx} aria-hidden="true" className="vsh-rev-star" />
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll ? reviews : reviews.slice(0, 6);
  const remainingCount = reviews.length - 6;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="vsh-reviews-section"
    >
      <div className="container">
        {/* Header */}
        <header className="vsh-reviews-header">
          <span className="vsh-reviews-eyebrow">Reviews</span>
          <h2 id="reviews-heading" className="vsh-reviews-title">
            Loved across{" "}
            <span className="vsh-reviews-highlight">Hyderabad</span>
          </h2>

          <div className="vsh-reviews-summary">
            <StarRow />
            <span className="vsh-reviews-score">4.9</span>
            <span aria-hidden="true" className="vsh-reviews-dot">
              •
            </span>
            <span className="vsh-reviews-count">
              {reviews.length} verified customer reviews
            </span>
          </div>
        </header>

        {/* Reviews Grid */}
        <ul
          className="vsh-reviews-grid"
          aria-label="Verified customer reviews for VSH Vape Shop Hyderabad"
        >
          {visibleReviews.map((r) => (
            <li key={`${r.name}-${r.area}`}>
              <article
                className="vsh-review-card"
                itemScope
                itemType="https://schema.org/Review"
              >
                <div
                  itemProp="itemReviewed"
                  itemScope
                  itemType="https://schema.org/Store"
                  className="vsh-rev-sr-only"
                >
                  <meta itemProp="name" content="VSH Vape Shop Hyderabad" />
                </div>

                {/* Top row: Stars + Product */}
                <div className="vsh-rev-top">
                  <div
                    itemProp="reviewRating"
                    itemScope
                    itemType="https://schema.org/Rating"
                  >
                    <meta itemProp="ratingValue" content="5" />
                    <meta itemProp="bestRating" content="5" />
                    <StarRow />
                  </div>
                  <span className="vsh-rev-product">{r.product}</span>
                </div>

                {/* Quote */}
                <blockquote className="vsh-rev-quote" itemProp="reviewBody">
                  &ldquo;{r.text}&rdquo;
                </blockquote>

                {/* Author Footer */}
                <div className="vsh-rev-author-row">
                  <span aria-hidden="true" className="vsh-rev-avatar">
                    {r.name.charAt(0).toUpperCase()}
                  </span>

                  <div className="vsh-rev-author-info">
                    <div
                      className="vsh-rev-author-name-wrap"
                      itemProp="author"
                      itemScope
                      itemType="https://schema.org/Person"
                    >
                      <span itemProp="name" className="vsh-rev-author-name">
                        {r.name}
                      </span>
                      <MdVerified
                        aria-label="Verified buyer"
                        className="vsh-rev-verified"
                      />
                    </div>
                    <p className="vsh-rev-buyer-loc">
                      Verified Buyer • {r.area}
                    </p>
                  </div>

                  <span className="vsh-rev-time">{r.time}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Bottom Actions: Load More + WhatsApp Order */}
        <div className="vsh-reviews-actions">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="vsh-rev-load-btn"
            aria-expanded={showAll}
          >
            <span>
              {showAll
                ? "Show Fewer Reviews"
                : `Show All ${reviews.length} Verified Reviews (${remainingCount} more)`}
            </span>
            {showAll ? (
              <MdExpandLess aria-hidden="true" className="vsh-rev-load-icon" />
            ) : (
              <MdExpandMore aria-hidden="true" className="vsh-rev-load-icon" />
            )}
          </button>

          <a
            href="https://wa.me/919251097294?text=Hi%2C%20I%20want%20to%20order%20from%20VSH%20Vape%20Shop%20Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="vsh-rev-wa-btn"
          >
            <FaWhatsapp aria-hidden="true" className="vsh-rev-wa-icon" />
            <span>Order on WhatsApp (Free 2-Hr HYD)</span>
          </a>
        </div>
      </div>

      {/* JSON-LD AggregateRating */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: "VSH Vape Shop Hyderabad",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: String(reviews.length),
              bestRating: "5",
            },
          }),
        }}
      />

      <style>{`
        .vsh-rev-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
        }

        .vsh-reviews-section {
          background-color: var(--color-off-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
          overflow-x: clip;
          max-width: 100%;
        }

        .vsh-reviews-header {
          text-align: center;
          margin-bottom: clamp(32px, 5vw, 48px);
        }

        .vsh-reviews-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--color-gold-dark);
          margin-bottom: 10px;
        }

        .vsh-reviews-title {
          font-size: clamp(1.75rem, 3.4vw, 2.5rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .vsh-reviews-highlight {
          color: var(--color-primary);
        }

        .vsh-reviews-summary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.35);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
        }

        .vsh-rev-stars {
          display: inline-flex;
          align-items: center;
          gap: 2px;
        }

        .vsh-rev-star {
          color: var(--color-gold);
          font-size: 1rem;
        }

        .vsh-reviews-score {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .vsh-reviews-dot {
          color: var(--color-gold);
        }

        .vsh-reviews-count {
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--color-text-muted);
        }

        /* ── 3-Column Grid ── */
        .vsh-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          min-width: 0;
        }

        .vsh-reviews-grid > li {
          min-width: 0;
          max-width: 100%;
        }

        .vsh-review-card {
          height: 100%;
          width: 100%;
          max-width: 100%;
          min-width: 0;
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

        .vsh-review-card:hover {
          transform: translateY(-3px);
          border-color: var(--color-gold);
          box-shadow: 0 10px 24px rgba(166, 113, 21, 0.1);
        }

        .vsh-rev-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
          flex-wrap: wrap;
        }

        .vsh-rev-product {
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--color-primary);
          background: rgba(169, 1, 2, 0.06);
          padding: 3px 9px;
          border-radius: var(--radius-full);
        }

        .vsh-rev-quote {
          font-size: 0.85rem;
          line-height: 1.65;
          color: var(--color-dark-gray);
          margin: 0 0 18px;
          flex: 1;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .vsh-rev-author-row {
          display: flex;
          align-items: center;
          gap: 11px;
          padding-top: 14px;
          border-top: 1px solid var(--color-gray);
        }

        .vsh-rev-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: #f3c15a;
          font-size: 0.875rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .vsh-rev-author-info {
          min-width: 0;
          flex: 1;
        }

        .vsh-rev-author-name-wrap {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .vsh-rev-author-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-text);
        }

        .vsh-rev-verified {
          color: var(--color-gold);
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        .vsh-rev-buyer-loc {
          font-size: 0.72rem;
          color: var(--color-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .vsh-rev-time {
          font-size: 0.7rem;
          color: var(--color-mid-gray);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* â”€â”€ Bottom Actions â”€â”€ */
        .vsh-reviews-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-top: 36px;
          flex-wrap: wrap;
        }

        .vsh-rev-load-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          color: var(--color-text);
          border: 1.5px solid var(--color-gold);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.875rem;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
          transition: background-color 0.2s ease, color 0.2s ease,
            transform 0.2s ease;
        }

        .vsh-rev-load-btn:hover {
          background: #fff9f2;
          color: var(--color-primary);
          transform: translateY(-1px);
        }

        .vsh-rev-load-icon {
          font-size: 1.2rem;
          color: var(--color-gold-dark);
        }

        .vsh-rev-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.875rem;
          font-weight: 700;
          box-shadow: 0 4px 16px rgba(169, 1, 2, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .vsh-rev-wa-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 22px rgba(169, 1, 2, 0.35);
        }

        .vsh-rev-wa-icon {
          font-size: 1.05rem;
          color: #f3c15a;
        }

        /* â”€â”€ Tablet â”€â”€ */
        @media (max-width: 1024px) {
          .vsh-reviews-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* â”€â”€ Mobile â”€â”€ */
        @media (max-width: 640px) {
          .vsh-reviews-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .vsh-review-card {
            padding: 16px;
            /* prevent card from causing horizontal overflow */
            max-width: 100%;
            overflow: hidden;
          }
          .vsh-reviews-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .vsh-rev-load-btn,
          .vsh-rev-wa-btn {
            justify-content: center;
            width: 100%;
            white-space: normal;
            text-align: center;
          }
          /* Summary pill wraps on small screens */
          .vsh-reviews-summary {
            flex-wrap: wrap;
            justify-content: center;
            padding: 8px 12px;
            gap: 6px;
          }
          /* Buyer location ellipsis already truncates - also allow wrap on tiny screens */
          .vsh-rev-buyer-loc {
            white-space: normal;
            font-size: 0.68rem;
          }
          .vsh-rev-author-row {
            flex-wrap: wrap;
            gap: 8px;
          }
          .vsh-rev-time {
            margin-left: auto;
          }
          .vsh-rev-quote {
            font-size: 0.82rem;
          }
          .vsh-rev-product {
            max-width: 100%;
            white-space: normal;
          }
        }

        @media (max-width: 380px) {
          .vsh-review-card {
            padding: 14px;
          }
          .vsh-reviews-summary {
            width: 100%;
            border-radius: var(--radius-md);
          }
          .vsh-rev-load-btn,
          .vsh-rev-wa-btn {
            padding: 11px 16px;
            font-size: 0.8125rem;
          }
        }
      `}</style>
    </section>
  );
}
