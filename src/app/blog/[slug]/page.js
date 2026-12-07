import Link from "next/link";
import { notFound } from "next/navigation";
import { MdArrowBack, MdBolt } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogs";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found | VSH Vape Shop Hyderabad" };
  }

  const canonicalUrl = `https://www.vapeshopshyderabad.com/blog/${post.slug}`;

  return {
    title: `${post.title} | VSH Vape Shop Hyderabad`,
    description: post.excerpt,
    keywords: [
      post.category,
      "vape shop hyderabad",
      "vape blog hyderabad",
      "free vape delivery hyderabad",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "VSH Vape Shop Hyderabad",
      title: `${post.title} | VSH Vape Shop Hyderabad`,
      description: post.excerpt,
      publishedTime: post.isoDate,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | VSH Vape Shop Hyderabad`,
      description: post.excerpt,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" role="main" className="vsh-post-main">
        <div className="container">
          <div className="vsh-post-wrap">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="vsh-post-breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="is-current">
                  {post.title}
                </li>
              </ol>
            </nav>

            <Link href="/blog" className="vsh-post-back">
              <MdArrowBack aria-hidden="true" />
              <span>Back to All Guides</span>
            </Link>

            <article className="vsh-post-article">
              <header className="vsh-post-header">
                <div className="vsh-post-meta">
                  <span className="vsh-post-cat">{post.category}</span>
                  <span aria-hidden="true">•</span>
                  <time dateTime={post.isoDate}>
                    {post.date}
                  </time>
                  <span aria-hidden="true">•</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">•</span>
                  <span>By {post.author}</span>
                </div>

                <h1 className="vsh-post-title">
                  {post.title}
                </h1>

                <div className="vsh-post-intro-box">
                  <p>{post.intro}</p>
                </div>
              </header>

              {/* Sections */}
              <div className="vsh-post-body">
                {post.sections.map((sec) => (
                  <section key={sec.heading} className="vsh-post-sec">
                    <h2>{sec.heading}</h2>
                    <p>{sec.body}</p>
                  </section>
                ))}
              </div>

              {/* Summary & Hyderabad Dispatch Advice */}
              <aside className="vsh-post-summary-box">
                <h2>Summary &amp; Hyderabad Dispatch Advice</h2>
                <p>{post.summary}</p>
                <div className="vsh-post-summary-footer">
                  <span className="vsh-post-dispatch-tag">
                    <MdBolt aria-hidden="true" />
                    <span>Free 45–120 Min Delivery across Hyderabad</span>
                  </span>
                  <a
                    href="https://wa.me/919546694590?text=Hi%2C%20I%20read%20your%20Hyderabad%20vape%20guide%20and%20want%20to%20order."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vsh-post-wa-btn"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </aside>
            </article>

            {/* More Helpful Hyderabad Vaping Guides */}
            <section
              aria-labelledby="more-guides-heading"
              className="vsh-post-related"
            >
              <h2 id="more-guides-heading" className="vsh-post-related-title">
                More Helpful <span>Hyderabad Vaping Guides</span>
              </h2>

              <ul className="vsh-post-related-grid">
                {relatedPosts.map((rel) => (
                  <li key={rel.slug}>
                    <article className="vsh-post-rel-card">
                      <span className="vsh-post-rel-cat">{rel.category}</span>
                      <h3>
                        <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                      </h3>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="vsh-post-rel-link"
                      >
                        <span>Read article</span>
                        <FiArrowRight aria-hidden="true" />
                      </Link>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* BlogPosting + BreadcrumbList JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "BlogPosting",
                  mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": `https://www.vapeshopshyderabad.com/blog/${post.slug}`,
                  },
                  headline: post.title,
                  description: post.excerpt,
                  image:
                    "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                  datePublished: post.isoDate,
                  dateModified: post.isoDate,
                  author: {
                    "@type": "Organization",
                    name: post.author,
                  },
                  publisher: {
                    "@type": "Organization",
                    name: "VSH Vape Shop Hyderabad",
                    logo: {
                      "@type": "ImageObject",
                      url: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                    },
                  },
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Vape Shop Hyderabad",
                      item: "https://www.vapeshopshyderabad.com",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Blog",
                      item: "https://www.vapeshopshyderabad.com/blog",
                    },
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: post.title,
                      item: `https://www.vapeshopshyderabad.com/blog/${post.slug}`,
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </main>

      <Footer />

      <style>{`
        .vsh-post-main {
          background-color: var(--color-white);
          padding: 24px 0 clamp(56px, 7vw, 88px);
        }

        .vsh-post-wrap {
          max-width: 900px;
          margin: 0 auto;
        }

        .vsh-post-breadcrumb ol {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 16px;
        }

        .vsh-post-breadcrumb a:hover {
          color: var(--color-primary);
        }

        .vsh-post-breadcrumb .is-current {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-post-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--color-gold-dark);
          margin-bottom: 20px;
        }

        .vsh-post-back:hover {
          color: var(--color-primary);
        }

        .vsh-post-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.78rem;
          color: var(--color-text-muted);
          margin-bottom: 14px;
        }

        .vsh-post-cat {
          padding: 3px 10px;
          border-radius: var(--radius-full);
          background: rgba(169, 1, 2, 0.08);
          color: var(--color-primary);
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .vsh-post-title {
          font-size: clamp(1.75rem, 3.8vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          color: var(--color-text);
          margin-bottom: 20px;
        }

        .vsh-post-intro-box {
          padding: 18px 20px;
          border-radius: var(--radius-sm);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.25);
          border-left: 4px solid var(--color-primary);
          margin-bottom: 32px;
        }

        .vsh-post-intro-box p {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--color-dark-gray);
        }

        .vsh-post-body {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 36px;
        }

        .vsh-post-sec h2 {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 8px;
        }

        .vsh-post-sec p {
          font-size: 0.925rem;
          line-height: 1.75;
          color: var(--color-text-muted);
        }

        .vsh-post-summary-box {
          padding: 24px;
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.3);
          margin-bottom: 44px;
        }

        .vsh-post-summary-box h2 {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-bottom: 8px;
        }

        .vsh-post-summary-box p {
          font-size: 0.875rem;
          line-height: 1.65;
          color: var(--color-dark-gray);
          margin-bottom: 18px;
        }

        .vsh-post-summary-footer {
          padding-top: 14px;
          border-top: 1px solid rgba(166, 113, 21, 0.2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }

        .vsh-post-dispatch-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--color-gold-dark);
        }

        .vsh-post-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.85rem;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(169, 1, 2, 0.22);
        }

        .vsh-post-related-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 18px;
        }

        .vsh-post-related-title span {
          color: var(--color-primary);
        }

        .vsh-post-related-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .vsh-post-rel-card {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 18px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          background: var(--color-white);
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .vsh-post-rel-card:hover {
          border-color: var(--color-gold);
          transform: translateY(-2px);
        }

        .vsh-post-rel-cat {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--color-gold-dark);
          margin-bottom: 8px;
        }

        .vsh-post-rel-card h3 {
          font-size: 0.9rem;
          font-weight: 700;
          line-height: 1.4;
          color: var(--color-text);
          margin-bottom: 14px;
          flex: 1;
        }

        .vsh-post-rel-card h3 a:hover {
          color: var(--color-primary);
        }

        .vsh-post-rel-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        @media (max-width: 820px) {
          .vsh-post-related-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
