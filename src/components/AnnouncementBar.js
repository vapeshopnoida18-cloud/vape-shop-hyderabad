"use client";
import {
  MdBolt,
  MdLocalShipping,
  MdLocationOn,
  MdVerified,
} from "react-icons/md";
import { FaAward, FaWhatsapp } from "react-icons/fa";
import { useShop } from "@/context/ShopContext";

const announcements = [
  {
    Icon: FaAward,
    highlight: "Vape Shop Hyderabad",
    text: " – #1 Store for Original Vapes, Pod Systems & Nic Salts",
  },
  {
    Icon: MdBolt,
    highlight: "Express 2-Hr Delivery",
    text: " – Same-Day Doorstep Delivery Across Hyderabad",
  },
  {
    Icon: MdVerified,
    highlight: "100% Genuine & Authentic",
    text: " – Official QR-Verified Elfbar, IGET, Caliburn & Nasty",
  },
  {
    Icon: MdLocationOn,
    highlight: "Serving All Hyderabad",
    text: " – Banjara Hills, Jubilee Hills, Madhapur, HITEC City & Gachibowli",
  },
  {
    Icon: MdLocalShipping,
    highlight: "Free Delivery on All Orders",
    text: " – UPI, Card & Cash on Delivery Across Hyderabad",
  },
  {
    Icon: FaWhatsapp,
    highlight: "Need Help? Order on WhatsApp",
    text: " – Instant Confirmation & Live Order Tracking",
    whatsappMessage: "Hi, I want to order from VSH Vape Shop Hyderabad",
  },
];

// Duplicate for seamless infinite marquee
const items = [...announcements, ...announcements];

export default function AnnouncementBar() {
  const { getWhatsappHref } = useShop();
  return (
    <aside
      aria-label="VSH Vape Shop Hyderabad announcements and delivery offers"
      className="vsh-announcement-bar"
    >
      {/* Left & Right Gradient Fade Edges */}
      <div aria-hidden="true" className="vsh-announcement-fade-left" />
      <div aria-hidden="true" className="vsh-announcement-fade-right" />

      <div className="animate-marquee vsh-announcement-track" aria-live="off">
        {items.map((item, i) => {
          const IconComponent = item.Icon;
          const content = (
            <>
              <IconComponent
                aria-hidden="true"
                className="vsh-announcement-icon"
              />
              <span className="vsh-announcement-text">
                <strong className="vsh-announcement-highlight">
                  {item.highlight}
                </strong>
                {item.text}
              </span>
              <span aria-hidden="true" className="vsh-announcement-sep">
                |
              </span>
            </>
          );

          return item.whatsappMessage ? (
            <a
              key={i}
              href={getWhatsappHref(item.whatsappMessage)}
              data-whatsapp-link
              data-whatsapp-text={item.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="vsh-announcement-item vsh-announcement-link"
            >
              {content}
            </a>
          ) : (
            <span key={i} className="vsh-announcement-item">
              {content}
            </span>
          );
        })}
      </div>

      <style>{`
        .vsh-announcement-bar {
          background-color: var(--color-primary);
          color: var(--color-white);
          border-bottom: 1.5px solid var(--color-gold);
          overflow: hidden;
          height: 40px;
          display: flex;
          align-items: center;
          position: relative;
          z-index: 60;
          width: 100%;
        }

        .vsh-announcement-fade-left,
        .vsh-announcement-fade-right {
          position: absolute;
          top: 0;
          width: 56px;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .vsh-announcement-fade-left {
          left: 0;
          background: linear-gradient(
            to right,
            var(--color-primary) 20%,
            transparent
          );
        }

        .vsh-announcement-fade-right {
          right: 0;
          background: linear-gradient(
            to left,
            var(--color-primary) 20%,
            transparent
          );
        }

        .vsh-announcement-track {
          display: flex;
          align-items: center;
        }

        .vsh-announcement-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0 22px;
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.02em;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.94);
        }

        .vsh-announcement-link {
          transition: opacity 0.2s ease;
        }

        .vsh-announcement-link:hover {
          opacity: 0.85;
          text-decoration: underline;
        }

        .vsh-announcement-icon {
          color: #f3c15a;
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        .vsh-announcement-highlight {
          color: #f3c15a;
          font-weight: 600;
        }

        .vsh-announcement-sep {
          margin-left: 18px;
          color: rgba(243, 193, 90, 0.45);
          font-weight: 400;
          font-size: 0.8rem;
        }

        @media (max-width: 768px) {
          .vsh-announcement-bar {
            height: 36px;
          }
          .vsh-announcement-fade-left,
          .vsh-announcement-fade-right {
            width: 28px;
          }
          .vsh-announcement-item {
            padding: 0 14px;
            gap: 6px;
            font-size: 0.72rem;
          }
          .vsh-announcement-icon {
            font-size: 0.85rem;
          }
          .vsh-announcement-sep {
            margin-left: 12px;
          }
        }

        @media (max-width: 480px) {
          .vsh-announcement-bar {
            height: 34px;
          }
          .vsh-announcement-fade-left,
          .vsh-announcement-fade-right {
            width: 18px;
          }
          .vsh-announcement-item {
            padding: 0 10px;
            font-size: 0.6875rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vsh-announcement-track {
            animation: none;
          }
        }
      `}</style>
    </aside>
  );
}
