"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MdFavorite,
  MdFavoriteBorder,
  MdVerifiedUser,
} from "react-icons/md";
import { FiArrowRight } from "react-icons/fi";
import {
  categories,
  formatINR,
  getDiscountPercent,
  products,
} from "@/data/products";
import { useShop } from "@/context/ShopContext";

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const { isWishlisted, toggleWishlist } = useShop();

  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleWishlistClick = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="vsh-products-section"
    >
      <div className="container">
        {/* Header */}
        <header className="vsh-products-header">
          <span className="vsh-products-pill">
            <MdVerifiedUser
              aria-hidden="true"
              className="vsh-products-pill-icon"
            />
            <span>100% Genuine Stock in Hyderabad</span>
          </span>

          <h2 id="featured-heading" className="vsh-products-title">
            Best Selling Vapes &amp; Pod Kits in{" "}
            <span className="vsh-products-gold">Hyderabad</span>
          </h2>

          <p className="vsh-products-subtitle">
            Official Elfbar, Nasty, Lost Mary, Uwell Caliburn &amp; Vaporesso
            devices with free same-day delivery across Hyderabad.
          </p>

          {/* Category Filter Tabs */}
          <div
            className="vsh-products-tabs"
            role="tablist"
            aria-label="Filter vapes by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`vsh-products-tab ${isActive ? "is-active" : ""}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </header>

        {/* Products Grid */}
        <ul
          className="vsh-products-grid"
          aria-label="Vape products available at VSH Vape Shop Hyderabad"
        >
          {filteredProducts.map((product) => {
            const discount = getDiscountPercent(
              product.price,
              product.originalPrice
            );
            const isSaved = isWishlisted(product.id);

            return (
              <li key={product.id}>
                <article
                  className="vsh-prod-card"
                  itemScope
                  itemType="https://schema.org/Product"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="vsh-prod-link"
                    aria-label={`View ${product.name} details — ${formatINR(product.price)}`}
                  >
                    {/* Image Box */}
                    <div className="vsh-prod-img-wrap">
                      <span className="vsh-prod-discount">
                        {discount}% OFF
                      </span>

                      <button
                        type="button"
                        onClick={(e) => handleWishlistClick(e, product.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className={`vsh-prod-wish ${isSaved ? "is-saved" : ""}`}
                      >
                        {isSaved ? (
                          <MdFavorite aria-hidden="true" />
                        ) : (
                          <MdFavoriteBorder aria-hidden="true" />
                        )}
                      </button>

                      <Image
                        src={product.image}
                        alt={product.alt}
                        width={400}
                        height={400}
                        unoptimized
                        itemProp="image"
                        className="vsh-prod-img"
                      />
                    </div>

                    {/* Details */}
                    <div className="vsh-prod-body">
                      <span className="vsh-prod-brand" itemProp="brand">
                        {product.brand}
                      </span>

                      <h3 className="vsh-prod-name" itemProp="name">
                        {product.name}
                      </h3>

                      <meta
                        itemProp="description"
                        content={product.description}
                      />

                      <div
                        itemProp="aggregateRating"
                        itemScope
                        itemType="https://schema.org/AggregateRating"
                      >
                        <meta
                          itemProp="ratingValue"
                          content={String(product.rating || "4.9")}
                        />
                        <meta
                          itemProp="reviewCount"
                          content={String(product.reviewCount || "24")}
                        />
                        <meta itemProp="bestRating" content="5" />
                      </div>

                      <div
                        itemProp="review"
                        itemScope
                        itemType="https://schema.org/Review"
                      >
                        <div
                          itemProp="reviewRating"
                          itemScope
                          itemType="https://schema.org/Rating"
                        >
                          <meta itemProp="ratingValue" content="5" />
                          <meta itemProp="bestRating" content="5" />
                        </div>
                        <div
                          itemProp="author"
                          itemScope
                          itemType="https://schema.org/Person"
                        >
                          <meta itemProp="name" content="Verified Hyderabad Buyer" />
                        </div>
                        <meta
                          itemProp="reviewBody"
                          content={`100% genuine ${product.name} delivered fast across Hyderabad.`}
                        />
                      </div>

                      <div
                        className="vsh-prod-footer"
                        itemProp="offers"
                        itemScope
                        itemType="https://schema.org/Offer"
                      >
                        <meta itemProp="priceCurrency" content="INR" />
                        <meta
                          itemProp="price"
                          content={String(product.price)}
                        />
                        <link
                          itemProp="availability"
                          href="https://schema.org/InStock"
                        />
                        <link
                          itemProp="url"
                          href={`https://www.vapeshopshyderabad.com/products/${product.slug}`}
                        />
                        <div
                          itemProp="shippingDetails"
                          itemScope
                          itemType="https://schema.org/OfferShippingDetails"
                        >
                          <div
                            itemProp="shippingRate"
                            itemScope
                            itemType="https://schema.org/MonetaryAmount"
                          >
                            <meta itemProp="value" content="0" />
                            <meta itemProp="currency" content="INR" />
                          </div>
                          <div
                            itemProp="shippingDestination"
                            itemScope
                            itemType="https://schema.org/DefinedRegion"
                          >
                            <meta itemProp="addressCountry" content="IN" />
                            <meta itemProp="addressRegion" content="TS" />
                          </div>
                          <div
                            itemProp="deliveryTime"
                            itemScope
                            itemType="https://schema.org/ShippingDeliveryTime"
                          >
                            <div
                              itemProp="handlingTime"
                              itemScope
                              itemType="https://schema.org/QuantitativeValue"
                            >
                              <meta itemProp="minValue" content="0" />
                              <meta itemProp="maxValue" content="0" />
                              <meta itemProp="unitCode" content="DAY" />
                            </div>
                            <div
                              itemProp="transitTime"
                              itemScope
                              itemType="https://schema.org/QuantitativeValue"
                            >
                              <meta itemProp="minValue" content="0" />
                              <meta itemProp="maxValue" content="1" />
                              <meta itemProp="unitCode" content="DAY" />
                            </div>
                          </div>
                        </div>
                        <div
                          itemProp="hasMerchantReturnPolicy"
                          itemScope
                          itemType="https://schema.org/MerchantReturnPolicy"
                        >
                          <meta itemProp="applicableCountry" content="IN" />
                          <link
                            itemProp="returnPolicyCategory"
                            href="https://schema.org/MerchantReturnFiniteReturnWindow"
                          />
                          <meta itemProp="merchantReturnDays" content="2" />
                          <link
                            itemProp="returnMethod"
                            href="https://schema.org/ReturnByMail"
                          />
                          <link
                            itemProp="returnFees"
                            href="https://schema.org/FreeReturn"
                          />
                        </div>
                        <div className="vsh-prod-prices">
                          <span className="vsh-prod-price">
                            {formatINR(product.price)}
                          </span>
                          <span className="vsh-prod-old-price">
                            {formatINR(product.originalPrice)}
                          </span>
                        </div>

                        <span className="vsh-prod-cta">
                          <span>View</span>
                          <FiArrowRight aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <style>{`
        .vsh-products-section {
          background-color: var(--color-off-white);
          padding-top: var(--section-pt);
          padding-bottom: var(--section-pb);
        }

        .vsh-products-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto clamp(32px, 4vw, 44px);
        }

        .vsh-products-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1px solid rgba(166, 113, 21, 0.35);
          color: var(--color-dark-gray);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 14px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .vsh-products-pill-icon {
          color: var(--color-gold);
          font-size: 0.95rem;
        }

        .vsh-products-title {
          font-size: clamp(1.625rem, 3.2vw, 2.35rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.2;
          margin-bottom: 12px;
        }

        .vsh-products-gold {
          color: var(--color-gold);
        }

        .vsh-products-subtitle {
          font-size: 0.9375rem;
          color: var(--color-text-muted);
          line-height: 1.65;
          margin-bottom: 24px;
        }

        .vsh-products-tabs {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vsh-products-tab {
          padding: 9px 18px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          color: var(--color-dark-gray);
          border: 1px solid var(--color-gray);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.8125rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .vsh-products-tab:hover {
          border-color: var(--color-gold);
          color: var(--color-primary);
        }

        .vsh-products-tab.is-active {
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          border-color: var(--color-primary);
          box-shadow: 0 4px 12px rgba(169, 1, 2, 0.22);
        }

        /* ── 4-Column Product Grid ── */
        .vsh-products-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .vsh-prod-card {
          height: 100%;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.25s ease, border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .vsh-prod-card:hover {
          transform: translateY(-4px);
          border-color: var(--color-gold);
          box-shadow: 0 12px 28px rgba(166, 113, 21, 0.12);
        }

        .vsh-prod-link {
          display: flex;
          flex-direction: column;
          height: 100%;
          text-decoration: none;
        }

        .vsh-prod-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          background: #fafafa;
          overflow: hidden;
        }

        .vsh-prod-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }

        .vsh-prod-card:hover .vsh-prod-img {
          transform: scale(1.04);
        }

        .vsh-prod-discount {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 2;
          padding: 4px 9px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          box-shadow: 0 2px 8px rgba(169, 1, 2, 0.25);
        }

        .vsh-prod-wish {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 2;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          color: var(--color-dark-gray);
          border: 1px solid var(--color-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .vsh-prod-wish:hover,
        .vsh-prod-wish.is-saved {
          color: var(--color-primary);
          transform: scale(1.08);
        }

        .vsh-prod-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 6px;
        }

        .vsh-prod-brand {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-gold-dark);
        }

        .vsh-prod-name {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--color-text);
          line-height: 1.38;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 6px;
        }

        .vsh-prod-footer {
          margin-top: auto;
          padding-top: 10px;
          border-top: 1px solid var(--color-gray);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .vsh-prod-prices {
          display: flex;
          align-items: baseline;
          gap: 6px;
          flex-wrap: wrap;
        }

        .vsh-prod-price {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--color-primary);
        }

        .vsh-prod-old-price {
          font-size: 0.76rem;
          color: var(--color-mid-gray);
          text-decoration: line-through;
        }

        .vsh-prod-cta {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--color-primary);
          transition: gap 0.2s ease;
        }

        .vsh-prod-card:hover .vsh-prod-cta {
          gap: 7px;
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .vsh-products-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }
        }

        /* ── Mobile (2 columns) ── */
        @media (max-width: 640px) {
          .vsh-products-tabs {
            gap: 6px;
          }
          .vsh-products-tab {
            padding: 7px 12px;
            font-size: 0.74rem;
          }
          .vsh-products-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .vsh-prod-body {
            padding: 12px 10px;
          }
          .vsh-prod-name {
            font-size: 0.8rem;
          }
          .vsh-prod-price {
            font-size: 0.92rem;
          }
          .vsh-prod-old-price {
            font-size: 0.68rem;
          }
          .vsh-prod-cta {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
