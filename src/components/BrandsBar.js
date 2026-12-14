"use client";
import Link from "next/link";
import { MdVerified } from "react-icons/md";
import { FaAward } from "react-icons/fa";

const brands = [
  { name: "IQOS TEREA", tag: "Heated Sticks", href: "#featured" },
  { name: "IQOS ILUMA", tag: "Smartcore Kits", href: "#featured" },
  { name: "Elfbar", tag: "Disposables", href: "#featured" },
  { name: "Lost Mary", tag: "Smart Vapes", href: "#featured" },
  { name: "Nasty", tag: "E-Liquids & Vapes", href: "#featured" },
  { name: "IGET", tag: "Bar Series", href: "#featured" },
  { name: "Uwell Caliburn", tag: "Pod Systems", href: "#categories" },
  { name: "Vaporesso", tag: "XROS Pods", href: "#categories" },
  { name: "Geekvape", tag: "Mods & Kits", href: "#categories" },
  { name: "Voopoo", tag: "Argus Series", href: "#categories" },
  { name: "SMOK", tag: "Coils & Kits", href: "#categories" },
];

const duplicated = [...brands, ...brands];

export default function BrandsBar() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="vsh-brands-bar"
    >
      <h2 id="brands-heading" className="vsh-brands-sr-only">
        Official Vape Brands Available at VSH Vape Shop Hyderabad
      </h2>

      <div className="vsh-brands-layout">
        {/* Left Label Badge (visible on tablet/desktop) */}
        <div className="vsh-brands-label">
          <FaAward aria-hidden="true" className="vsh-brands-label-icon" />
          <span>Authorized Brands in Hyderabad</span>
        </div>

        {/* Scrolling Brand Pills */}
        <div className="vsh-brands-marquee-wrap">
          <div aria-hidden="true" className="vsh-brands-fade-left" />
          <div aria-hidden="true" className="vsh-brands-fade-right" />

          <div
            className="animate-marquee vsh-brands-track"
            style={{ animationDuration: "26s" }}
          >
            {duplicated.map((b, i) => (
              <Link
                key={`${b.name}-${i}`}
                href={b.href}
                className="vsh-brand-pill"
                aria-label={`Shop ${b.name} ${b.tag} in Hyderabad`}
              >
                <MdVerified aria-hidden="true" className="vsh-brand-verified" />
                <span className="vsh-brand-name">{b.name}</span>
                <span className="vsh-brand-tag">{b.tag}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .vsh-brands-sr-only {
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

        .vsh-brands-bar {
          background: linear-gradient(180deg, #fffaf8 0%, #ffffff 100%);
          padding: 14px 0;
          overflow: hidden;
        }

        .vsh-brands-layout {
          display: flex;
          align-items: center;
          max-width: var(--container-max);
          margin-inline: auto;
          padding-inline: var(--container-px);
          gap: 16px;
        }

        .vsh-brands-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          padding: 8px 14px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          box-shadow: 0 2px 10px rgba(169, 1, 2, 0.2);
          white-space: nowrap;
        }

        .vsh-brands-label-icon {
          color: #f3c15a;
          font-size: 0.9rem;
        }

        .vsh-brands-marquee-wrap {
          position: relative;
          flex: 1;
          min-width: 0;
          overflow: hidden;
        }

        .vsh-brands-fade-left,
        .vsh-brands-fade-right {
          position: absolute;
          top: 0;
          width: 36px;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .vsh-brands-fade-left {
          left: 0;
          background: linear-gradient(to right, #fffaf8, transparent);
        }

        .vsh-brands-fade-right {
          right: 0;
          background: linear-gradient(to left, #ffffff, transparent);
        }

        .vsh-brands-track {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .vsh-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 14px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.25);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
          white-space: nowrap;
          transition: transform 0.2s ease, border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .vsh-brand-pill:hover {
          transform: translateY(-1px);
          border-color: var(--color-primary);
          box-shadow: 0 4px 12px rgba(169, 1, 2, 0.12);
        }

        .vsh-brand-verified {
          color: var(--color-gold);
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        .vsh-brand-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-text);
          letter-spacing: 0.02em;
        }

        .vsh-brand-tag {
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--color-primary);
          background: rgba(169, 1, 2, 0.07);
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        /* ── Tablet & Mobile ── */
        @media (max-width: 900px) {
          .vsh-brands-layout {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
            padding-inline: 0;
          }
          .vsh-brands-label {
            align-self: center;
            font-size: 0.68rem;
            padding: 6px 12px;
          }
          .vsh-brands-fade-left,
          .vsh-brands-fade-right {
            width: 24px;
          }
        }

        @media (max-width: 480px) {
          .vsh-brands-bar {
            padding: 12px 0;
          }
          .vsh-brand-pill {
            padding: 6px 11px;
            gap: 5px;
          }
          .vsh-brand-name {
            font-size: 0.74rem;
          }
          .vsh-brand-tag {
            font-size: 0.62rem;
            padding: 2px 6px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vsh-brands-track {
            animation: none;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
