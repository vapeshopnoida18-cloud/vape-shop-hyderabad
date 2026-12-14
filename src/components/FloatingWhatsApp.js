"use client";
import { FaWhatsapp } from "react-icons/fa";
import { useShop } from "@/context/ShopContext";

export default function FloatingWhatsApp() {
  const { siteContact, getWhatsappHref } = useShop();
  const waMessage = "Hi VSH Vape Shop Hyderabad, I want to place an order.";

  return (
    <a
      href={getWhatsappHref(waMessage)}
      data-whatsapp-link
      data-whatsapp-text={waMessage}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat and order on WhatsApp (${siteContact.phone})`}
      className="vsh-wa-float"
    >
      <span aria-hidden="true" className="vsh-wa-online-dot" />
      <FaWhatsapp aria-hidden="true" className="vsh-wa-float-icon" />
      <span className="vsh-wa-tooltip">Order on WhatsApp</span>

      <style>{`
        .vsh-wa-float {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 45;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 26px rgba(37, 211, 102, 0.42);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .vsh-wa-float:hover {
          transform: translateY(-3px) scale(1.04);
          box-shadow: 0 12px 32px rgba(37, 211, 102, 0.55);
        }

        .vsh-wa-float-icon {
          font-size: 1.85rem;
        }

        .vsh-wa-online-dot {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background-color: #25d366;
          border: 2.5px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          animation: vshWaPulse 2s infinite;
        }

        .vsh-wa-tooltip {
          position: absolute;
          right: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%) translateX(6px);
          background: var(--color-text);
          color: #ffffff;
          font-size: 0.76rem;
          font-weight: 600;
          white-space: nowrap;
          padding: 7px 12px;
          border-radius: var(--radius-full);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .vsh-wa-float:hover .vsh-wa-tooltip {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        @keyframes vshWaPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.65);
          }
          70% {
            box-shadow: 0 0 0 8px rgba(37, 211, 102, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }

        @media (max-width: 768px) {
          .vsh-wa-float {
            right: 16px;
            bottom: 16px;
            width: 52px;
            height: 52px;
          }
          .vsh-wa-float-icon {
            font-size: 1.65rem;
          }
          .vsh-wa-online-dot {
            width: 12px;
            height: 12px;
            border-width: 2px;
          }
          .vsh-wa-tooltip {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vsh-wa-online-dot {
            animation: none;
          }
        }
      `}</style>
    </a>
  );
}
