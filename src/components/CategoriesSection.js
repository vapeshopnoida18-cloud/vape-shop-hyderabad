"use client";
const categories = [
  {
    id: "disposable",
    icon: "💨",
    title: "Disposable Vapes",
    desc: "Pre-filled, ready-to-use devices. No charging, no refilling.",
    count: "150+ Products",
    highlight: true,
  },
  {
    id: "pods",
    icon: "🔋",
    title: "Pod Systems",
    desc: "Refillable pod kits for a customised vaping experience.",
    count: "80+ Products",
    highlight: false,
  },
  {
    id: "eliquids",
    icon: "🫧",
    title: "E-Liquids",
    desc: "Premium freebase & nic-salt e-liquids in 50+ flavours.",
    count: "200+ Products",
    highlight: false,
  },
  {
    id: "nicsalts",
    icon: "⚡",
    title: "Nic Salts",
    desc: "Smooth throat hit with faster nicotine absorption.",
    count: "60+ Products",
    highlight: false,
  },
  {
    id: "mods",
    icon: "🛠️",
    title: "Vape Mods & Kits",
    desc: "Advanced sub-ohm devices for experienced vapers.",
    count: "40+ Products",
    highlight: false,
  },
  {
    id: "accessories",
    icon: "🔌",
    title: "Accessories",
    desc: "Coils, tanks, chargers, cotton & more.",
    count: "120+ Products",
    highlight: false,
  },
];

export default function CategoriesSection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="section"
      style={{ backgroundColor: "var(--color-white)" }}
    >
      <div className="container">
        <header className="section-header">
          <span className="eyebrow" role="text">Browse by Category</span>
          <h2 id="categories-heading">
            Everything You Need to Vape in{" "}
            <span style={{ color: "var(--color-primary)" }}>Hyderabad</span>
          </h2>
          <p>
            From disposables to advanced mods, we stock Hyderabad&apos;s widest
            range of vaping products — all 100% authentic.
          </p>
        </header>

        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
          }}
          role="list"
          aria-label="Vape product categories"
        >
          {categories.map((cat) => (
            <li key={cat.id}>
              <a
                href={`#${cat.id}`}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "28px 24px",
                  border: cat.highlight
                    ? "2px solid var(--color-primary)"
                    : "2px solid transparent",
                  position: "relative",
                  overflow: "visible",
                  textDecoration: "none",
                }}
                aria-label={`Browse ${cat.title} — ${cat.count}`}
              >
                {cat.highlight && (
                  <span
                    className="badge badge-red"
                    style={{
                      position: "absolute",
                      top: "-12px",
                      right: "16px",
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                    }}
                    aria-label="Most popular category"
                  >
                    🔥 Popular
                  </span>
                )}

                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "var(--radius-md)",
                    background: cat.highlight
                      ? "linear-gradient(135deg, var(--color-primary), var(--color-primary-light))"
                      : "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "16px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {cat.icon}
                </div>

                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--color-text)",
                    marginBottom: "8px",
                  }}
                >
                  {cat.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-text-muted)",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                    flex: 1,
                  }}
                >
                  {cat.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: cat.highlight
                        ? "var(--color-primary)"
                        : "var(--color-gold)",
                    }}
                  >
                    {cat.count}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                    style={{
                      color: cat.highlight
                        ? "var(--color-primary)"
                        : "var(--color-gold)",
                    }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
