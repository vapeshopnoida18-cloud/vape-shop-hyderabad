"use client";
import { useState } from "react";
import Link from "next/link";
import { MdSearch } from "react-icons/md";
import { FiArrowRight } from "react-icons/fi";
import { blogCategories, blogPosts } from "@/data/blogs";

export default function BlogListClient() {
  const [activeCat, setActiveCat] = useState("All");
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();
  const filtered = blogPosts.filter((post) => {
    const matchesCat = activeCat === "All" || post.category === activeCat;
    const matchesQuery =
      !trimmed ||
      post.title.toLowerCase().includes(trimmed) ||
      post.excerpt.toLowerCase().includes(trimmed) ||
      post.category.toLowerCase().includes(trimmed);
    return matchesCat && matchesQuery;
  });

  return (
    <main id="main-content" role="main" className="vsh-blog-main">
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="vsh-blog-breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="is-current">
              Blog
            </li>
          </ol>
        </nav>

        {/* Header */}
        <header className="vsh-blog-header">
          <h1 className="vsh-blog-title">
            Vape <span>Blog</span>
          </h1>
          <p className="vsh-blog-subtitle">
            Buying guides, brand comparisons, device reviews, and Hyderabad
            delivery advice from VSH Vape Shop Hyderabad.
          </p>

          {/* Filter Pills + Search */}
          <div className="vsh-blog-controls">
            <div
              className="vsh-blog-tabs"
              role="tablist"
              aria-label="Filter blog articles by category"
            >
              {blogCategories.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCat(cat)}
                    className={`vsh-blog-tab ${isActive ? "is-active" : ""}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="vsh-blog-search-box">
              <MdSearch aria-hidden="true" className="vsh-blog-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides..."
                aria-label="Search vape blog guides"
                className="vsh-blog-search-input"
              />
            </div>
          </div>
        </header>

        {/* Article List */}
        <section aria-label="Hyderabad vaping articles and guides">
          {filtered.length === 0 ? (
            <p className="vsh-blog-empty">
              No guides found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="vsh-blog-list">
              {filtered.map((post) => (
                <li key={post.slug}>
                  <article className="vsh-blog-card">
                    <div className="vsh-blog-meta">
                      <time dateTime={post.isoDate}>{post.date}</time>
                      <span aria-hidden="true">•</span>
                      <span>{post.readTime}</span>
                      <span aria-hidden="true">•</span>
                      <span className="vsh-blog-cat">{post.category}</span>
                    </div>

                    <h2 className="vsh-blog-card-title">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="vsh-blog-card-excerpt">{post.excerpt}</p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="vsh-blog-read-link"
                    >
                      <span>Read guide</span>
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <style>{`
        .vsh-blog-main {
          background-color: var(--color-white);
          padding: 24px 0 clamp(56px, 7vw, 88px);
        }

        .vsh-blog-breadcrumb ol {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 18px;
        }

        .vsh-blog-breadcrumb a:hover {
          color: var(--color-primary);
        }

        .vsh-blog-breadcrumb .is-current {
          color: var(--color-primary);
          font-weight: 600;
        }

        .vsh-blog-header {
          margin-bottom: 32px;
        }

        .vsh-blog-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.15;
          margin-bottom: 10px;
        }

        .vsh-blog-title span {
          color: var(--color-primary);
        }

        .vsh-blog-subtitle {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          margin-bottom: 24px;
          max-width: 660px;
        }

        .vsh-blog-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .vsh-blog-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vsh-blog-tab {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--color-dark-gray);
          transition: all 0.2s ease;
        }

        .vsh-blog-tab:hover {
          border-color: var(--color-gold);
          color: var(--color-primary);
        }

        .vsh-blog-tab.is-active {
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          border-color: var(--color-primary);
        }

        .vsh-blog-search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: var(--radius-full);
          border: 1.5px solid var(--color-gray);
          background: var(--color-white);
          min-width: 240px;
          transition: border-color 0.2s ease;
        }

        .vsh-blog-search-box:focus-within {
          border-color: var(--color-primary);
        }

        .vsh-blog-search-icon {
          font-size: 1.1rem;
          color: var(--color-mid-gray);
        }

        .vsh-blog-search-input {
          border: none;
          outline: none;
          width: 100%;
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.84rem;
          color: var(--color-text);
          background: transparent;
        }

        .vsh-blog-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .vsh-blog-card {
          padding: clamp(20px, 3vw, 28px);
          border-radius: var(--radius-md);
          border: 1px solid var(--color-gray);
          background: var(--color-white);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.22s ease, border-color 0.22s ease,
            box-shadow 0.22s ease;
        }

        .vsh-blog-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-gold);
          box-shadow: 0 10px 24px rgba(166, 113, 21, 0.1);
        }

        .vsh-blog-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.76rem;
          color: var(--color-text-muted);
          margin-bottom: 10px;
        }

        .vsh-blog-cat {
          color: var(--color-gold-dark);
          font-weight: 700;
        }

        .vsh-blog-card-title {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.3;
          margin-bottom: 10px;
        }

        .vsh-blog-card-title a:hover {
          color: var(--color-primary);
        }

        .vsh-blog-card-excerpt {
          font-size: 0.875rem;
          line-height: 1.65;
          color: var(--color-text-muted);
          margin-bottom: 16px;
          max-width: 820px;
        }

        .vsh-blog-read-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--color-primary);
          transition: gap 0.2s ease, color 0.2s ease;
        }

        .vsh-blog-read-link:hover {
          color: var(--color-gold-dark);
          gap: 9px;
        }

        .vsh-blog-empty {
          padding: 36px;
          text-align: center;
          color: var(--color-text-muted);
          border: 1px dashed var(--color-gray);
          border-radius: var(--radius-md);
        }

        @media (max-width: 640px) {
          .vsh-blog-search-box {
            width: 100%;
          }
          .vsh-blog-tab {
            padding: 6px 12px;
            font-size: 0.74rem;
          }
        }
      `}</style>
    </main>
  );
}
