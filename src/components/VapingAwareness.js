"use client";
import Link from "next/link";
import {
  MdDescription,
  MdErrorOutline,
  MdInfoOutline,
  MdVerifiedUser,
} from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";

const awarenessCards = [
  {
    category: "GUIDE",
    Icon: MdInfoOutline,
    title: "Vaping & E-Cigarettes",
    desc: "Understand how disposable vapes, pod systems, and e-liquids work for adult users in Hyderabad.",
    href: "#faqs",
  },
  {
    category: "RISKS",
    Icon: MdErrorOutline,
    title: "Nicotine Awareness",
    desc: "Learn about nicotine strengths, dependence, and responsible 21+ adult usage.",
    href: "#faqs",
  },
  {
    category: "SAFETY",
    Icon: MdVerifiedUser,
    title: "Health & Safety",
    desc: "Verify scratch-QR authenticity on vapes and follow essential device safety guidelines.",
    href: "#why-us",
  },
  {
    category: "LEGAL",
    Icon: MdDescription,
    title: "Indian Vape Laws",
    desc: "Read about India's e-cigarette regulations and strict 21+ age compliance in Hyderabad.",
    href: "#contact",
  },
];

export default function VapingAwareness() {
  return (
    <section
      id="awareness"
      aria-labelledby="awareness-heading"
      className="vsh-awareness-section"
    >
      <div className="container">
        {/* Header Row */}
        <header className="vsh-awareness-header">
          <div className="vsh-awareness-header-left">
            <div className="vsh-awareness-eyebrow">
              <span aria-hidden="true" className="vsh-awareness-line" />
              <span>HYDERABAD VAPING AWARENESS</span>
            </div>

            <h2 id="awareness-heading" className="vsh-awareness-title">
              Vaping Awareness &amp; Health Information in{" "}
              <span className="vsh-awareness-gold">Hyderabad</span>
            </h2>

            <p className="vsh-awareness-subtitle">
              Learn about vaping, nicotine dependence, product authenticity, and
              the legal regulations surrounding e-cigarettes for adult users in
              Hyderabad and across India.
            </p>
          </div>

          <Link
            href="#faqs"
            className="vsh-awareness-explore"
            aria-label="Explore full vaping awareness guide for Hyderabad"
          >
            <span>Explore Full Guide</span>
            <FiArrowUpRight
              aria-hidden="true"
              className="vsh-awareness-explore-icon"
            />
          </Link>
        </header>

        {/* 4 Semantic Cards Grid */}
        <ul
          className="vsh-awareness-grid"
          aria-label="Vaping awareness and legal information guides"
        >
          {awarenessCards.map((card) => {
            const IconComponent = card.Icon;
            return (
              <li key={card.title}>
                <article className="vsh-awareness-card">
                  <div className="vsh-awareness-card-top">
                    <span className="vsh-awareness-cat">
                      <IconComponent
                        aria-hidden="true"
                        className="vsh-awareness-cat-icon"
                      />
                      <span>{card.category}</span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="vsh-awareness-corner-arrow"
                    />
                  </div>

                  <h3 className="vsh-awareness-card-title">{card.title}</h3>
                  <p className="vsh-awareness-card-desc">{card.desc}</p>

                  <div className="vsh-awareness-card-footer">
                    <Link
                      href={card.href}
                      className="vsh-awareness-read-more"
                      aria-label={`Read more about ${card.title}`}
                    >
                      <span>Read More</span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="vsh-awareness-read-icon"
                      />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <style>{`
        .vsh-awareness-section {
          background-color: var(--color-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
        }

        .vsh-awareness-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: clamp(28px, 4vw, 40px);
          flex-wrap: wrap;
        }

        .vsh-awareness-header-left {
          max-width: 680px;
        }

        .vsh-awareness-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-gold-dark);
          margin-bottom: 12px;
        }

        .vsh-awareness-line {
          width: 24px;
          height: 2px;
          background: linear-gradient(
            90deg,
            var(--color-primary),
            var(--color-gold)
          );
          border-radius: 2px;
        }

        .vsh-awareness-title {
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-weight: 800;
          line-height: 1.2;
          color: var(--color-text);
          margin-bottom: 12px;
          letter-spacing: -0.015em;
        }

        .vsh-awareness-gold {
          color: var(--color-gold);
          display: inline-block;
        }

        .vsh-awareness-subtitle {
          font-size: 0.9375rem;
          line-height: 1.7;
          color: var(--color-text-muted);
        }

        .vsh-awareness-explore {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-primary);
          padding: 8px 14px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(166, 113, 21, 0.35);
          background: #fffaf7;
          white-space: nowrap;
          transition: background-color 0.2s ease, border-color 0.2s ease,
            transform 0.2s ease;
        }

        .vsh-awareness-explore:hover {
          background: var(--color-primary);
          color: var(--color-white);
          border-color: var(--color-primary);
          transform: translateY(-1px);
        }

        .vsh-awareness-explore-icon {
          font-size: 1rem;
          color: var(--color-gold);
          transition: color 0.2s ease;
        }

        .vsh-awareness-explore:hover .vsh-awareness-explore-icon {
          color: #f3c15a;
        }

        .vsh-awareness-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .vsh-awareness-card {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 22px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.25s ease, border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .vsh-awareness-card:hover {
          transform: translateY(-3px);
          border-color: var(--color-gold);
          box-shadow: 0 10px 26px rgba(166, 113, 21, 0.12);
        }

        .vsh-awareness-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .vsh-awareness-cat {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-gold-dark);
        }

        .vsh-awareness-cat-icon {
          font-size: 0.95rem;
          color: var(--color-primary);
        }

        .vsh-awareness-corner-arrow {
          font-size: 0.95rem;
          color: var(--color-mid-gray);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .vsh-awareness-card:hover .vsh-awareness-corner-arrow {
          color: var(--color-primary);
          transform: translate(2px, -2px);
        }

        .vsh-awareness-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 8px;
          line-height: 1.35;
        }

        .vsh-awareness-card-desc {
          font-size: 0.825rem;
          line-height: 1.6;
          color: var(--color-text-muted);
          margin-bottom: 18px;
          flex: 1;
        }

        .vsh-awareness-card-footer {
          padding-top: 14px;
          border-top: 1px solid var(--color-gray);
        }

        .vsh-awareness-read-more {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-primary);
          transition: color 0.2s ease, gap 0.2s ease;
        }

        .vsh-awareness-read-more:hover {
          color: var(--color-gold-dark);
          gap: 8px;
        }

        .vsh-awareness-read-icon {
          font-size: 0.95rem;
          color: var(--color-gold);
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .vsh-awareness-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 640px) {
          .vsh-awareness-header {
            align-items: flex-start;
            gap: 16px;
          }
          .vsh-awareness-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .vsh-awareness-card {
            padding: 14px 12px;
          }
          .vsh-awareness-card-top {
            margin-bottom: 10px;
          }
          .vsh-awareness-cat {
            font-size: 0.62rem;
          }
          .vsh-awareness-card-title {
            font-size: 0.84rem;
          }
          .vsh-awareness-card-desc {
            font-size: 0.72rem;
            margin-bottom: 12px;
          }
          .vsh-awareness-card-footer {
            padding-top: 10px;
          }
          .vsh-awareness-read-more {
            font-size: 0.74rem;
          }
        }
      `}</style>
    </section>
  );
}
