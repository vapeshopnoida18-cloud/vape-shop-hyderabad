"use client";
import { useState } from "react";
import { MdExpandMore } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { useShop } from "@/context/ShopContext";

const faqs = [
  {
    q: "Which is the best vape shop in Hyderabad for original vapes?",
    a: "VSH Vape Shop Hyderabad is rated #1 for authentic disposable vapes, pod systems, nic salts, and accessories. Every order includes free same-day delivery across Banjara Hills, Jubilee Hills, Madhapur, HITEC City, Gachibowli, Kondapur, and all Hyderabad areas.",
  },
  {
    q: "Is delivery free on all vape orders in Hyderabad?",
    a: "Yes, VSH Vape Shop Hyderabad offers 100% free delivery on all orders with no minimum order value. Orders placed before 8 PM qualify for express 45-minute to 2-hour doorstep delivery across Hyderabad.",
  },
  {
    q: "Are all vapes at VSH Vape Shop Hyderabad 100% genuine?",
    a: "Yes. All disposable vapes, pod kits, and e-liquids are sourced from authorized distributors and carry official scratch-QR security codes that you can verify directly on the manufacturer's website.",
  },
  {
    q: "How can I buy vapes online in Hyderabad with Cash on Delivery or UPI?",
    a: "You can order directly via WhatsApp using the WhatsApp Order button or through our catalog. We accept UPI, Credit/Debit Cards, and Cash on Delivery (COD) with 100% discreet packaging.",
  },
  {
    q: "What vape brands do you stock in Hyderabad?",
    a: "We stock top global brands in Hyderabad including Elfbar, Lost Mary, IGET, Nasty, Uwell Caliburn, Vaporesso, Geekvape, Voopoo, SMOK, and Pod Salt, with fresh stock and new flavours added weekly.",
  },
  {
    q: "Do you sell nic salts, e-liquids, and replacement coils in Hyderabad?",
    a: "Yes, we stock over 200 imported e-liquids, nic salts (20mg–50mg), refillable pod cartridges, and replacement coils compatible with Caliburn, Vaporesso XROS, Voopoo, and SMOK devices.",
  },
  {
    q: "How fast is same-day vape delivery in Hyderabad?",
    a: "Our express Hyderabad dispatch delivers within 45 minutes to 2 hours in central zones like Banjara Hills, Jubilee Hills, Madhapur, HITEC City, and Gachibowli, with same-day delivery citywide.",
  },
  {
    q: "Do you sell IQOS ILUMA devices and IQOS TEREA sticks in Hyderabad?",
    a: "Yes. VSH Vape Shop Hyderabad stocks 100% sealed IQOS ILUMA i Prime and One kits along with all popular IQOS TEREA flavours—Amber, Bronze, Purple Wave, Silver, Turquoise, Sun Pearl, Yellow, Zing Wave, and Summer Wave—with free 2-hour Hyderabad delivery.",
  },
  {
    q: "What is the age requirement and return policy at VSH Vape Shop?",
    a: "VSH strictly serves adult smokers and vapers aged 21+ only. We offer a 7-day replacement guarantee for any sealed manufacturing defect—simply message our WhatsApp support team with your order details.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const { getWhatsappHref } = useShop();
  const waMessage = "Hi, I have a question about VSH Vape Shop Hyderabad";

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="vsh-faq-section"
    >
      <div className="container">
        <header className="vsh-faq-header">
          <span className="vsh-faq-eyebrow">Vape Shop Hyderabad FAQ</span>
          <h2 id="faq-heading" className="vsh-faq-title">
            Frequently Asked{" "}
            <span className="vsh-faq-highlight">Questions</span>
          </h2>
          <p className="vsh-faq-subtitle">
            Everything you need to know about buying authentic vapes, pods, and
            e-liquids with free delivery in Hyderabad.
          </p>
        </header>

        <div className="vsh-faq-list">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const num = String(i + 1).padStart(2, "0");

            return (
              <article
                key={faq.q}
                className={`vsh-faq-item ${isOpen ? "is-open" : ""}`}
              >
                <h3 className="vsh-faq-q-wrap">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="vsh-faq-trigger"
                  >
                    <span className="vsh-faq-num" aria-hidden="true">
                      {num}
                    </span>
                    <span className="vsh-faq-question">
                      {faq.q}
                    </span>
                    <span className="vsh-faq-icon-box" aria-hidden="true">
                      <MdExpandMore className="vsh-faq-icon" />
                    </span>
                  </button>
                </h3>

                {/* Always kept in DOM for full SEO crawlability */}
                <div
                  id={`faq-answer-${i}`}
                  className="vsh-faq-answer-wrap"
                  hidden={!isOpen}
                >
                  <p className="vsh-faq-answer">
                    {faq.a}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="vsh-faq-cta">
          <p className="vsh-faq-cta-text">
            Still have questions about vapes or delivery in Hyderabad?
          </p>
          <a
            href={getWhatsappHref(waMessage)}
            data-whatsapp-link
            data-whatsapp-text={waMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="vsh-faq-wa-btn"
          >
            <FaWhatsapp aria-hidden="true" className="vsh-faq-wa-icon" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* JSON-LD FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />

      <style>{`
        .vsh-faq-section {
          background-color: var(--color-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
        }

        .vsh-faq-header {
          text-align: center;
          max-width: 640px;
          margin: 0 auto clamp(32px, 4vw, 44px);
        }

        .vsh-faq-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-gold-dark);
          margin-bottom: 10px;
        }

        .vsh-faq-title {
          font-size: clamp(1.625rem, 3.2vw, 2.35rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.2;
          margin-bottom: 12px;
        }

        .vsh-faq-highlight {
          color: var(--color-primary);
        }

        .vsh-faq-subtitle {
          font-size: 0.9375rem;
          color: var(--color-text-muted);
          line-height: 1.65;
        }

        .vsh-faq-list {
          max-width: 840px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .vsh-faq-item {
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .vsh-faq-item:hover {
          border-color: rgba(166, 113, 21, 0.55);
        }

        .vsh-faq-item.is-open {
          border-color: var(--color-gold);
          box-shadow: 0 6px 20px rgba(169, 1, 2, 0.06);
        }

        .vsh-faq-q-wrap {
          margin: 0;
        }

        .vsh-faq-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          text-align: left;
          background: transparent;
          cursor: pointer;
          font-family: var(--font-poppins, Poppins, sans-serif);
        }

        .vsh-faq-num {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-gold-dark);
          background: rgba(166, 113, 21, 0.1);
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          flex-shrink: 0;
        }

        .vsh-faq-item.is-open .vsh-faq-num {
          background: var(--color-primary);
          color: #f3c15a;
        }

        .vsh-faq-question {
          flex: 1;
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--color-text);
          line-height: 1.45;
          transition: color 0.2s ease;
        }

        .vsh-faq-item.is-open .vsh-faq-question {
          color: var(--color-primary);
        }

        .vsh-faq-icon-box {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--color-light-gray);
          color: var(--color-dark-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background-color 0.2s ease, color 0.2s ease,
            transform 0.25s ease;
        }

        .vsh-faq-item.is-open .vsh-faq-icon-box {
          background: var(--color-primary);
          color: var(--color-white);
          transform: rotate(180deg);
        }

        .vsh-faq-icon {
          font-size: 1.25rem;
        }

        .vsh-faq-answer-wrap {
          padding: 0 20px 18px 60px;
        }

        .vsh-faq-answer {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .vsh-faq-cta {
          max-width: 840px;
          margin: 28px auto 0;
          padding: 18px 22px;
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.28);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .vsh-faq-cta-text {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-dark-gray);
        }

        .vsh-faq-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.84rem;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(169, 1, 2, 0.2);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .vsh-faq-wa-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(169, 1, 2, 0.3);
        }

        .vsh-faq-wa-icon {
          font-size: 1rem;
          color: #f3c15a;
        }

        /* â”€â”€ Mobile â”€â”€ */
        @media (max-width: 640px) {
          .vsh-faq-trigger {
            padding: 14px 14px;
            gap: 10px;
          }
          .vsh-faq-question {
            font-size: 0.85rem;
          }
          .vsh-faq-answer-wrap {
            padding: 0 14px 14px 14px;
          }
          .vsh-faq-answer {
            font-size: 0.8125rem;
          }
          .vsh-faq-cta {
            flex-direction: column;
            align-items: stretch;
            text-align: center;
            padding: 16px;
          }
          .vsh-faq-wa-btn {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
