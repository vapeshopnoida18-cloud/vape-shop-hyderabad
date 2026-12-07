"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MdAdd,
  MdBolt,
  MdCheckCircle,
  MdFavorite,
  MdFavoriteBorder,
  MdInventory2,
  MdLocalShipping,
  MdRemove,
  MdShoppingBag,
  MdStar,
  MdVerified,
  MdVerifiedUser,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { formatINR, getDiscountPercent } from "@/data/products";
import { useShop } from "@/context/ShopContext";

export default function ProductDetailClient({ product, relatedProducts }) {
  const [selectedOption, setSelectedOption] = useState(
    product.options?.[0] || "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const { isWishlisted, toggleWishlist, addToCart, setCartOpen } = useShop();
  const saved = isWishlisted(product.id);

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const savings = product.originalPrice - product.price;
  const totalAmount = product.price * quantity;

  const whatsappUrl = `https://wa.me/919546694590?text=${encodeURIComponent(
    `Hi VSH Vape Shop Hyderabad, I want to order:\nProduct: ${product.name}\nOption: ${selectedOption}\nQuantity: ${quantity}\nTotal: ${formatINR(totalAmount)}`
  )}`;

  return (
    <main id="main-content" role="main" className="vsh-pdp-main">
      <div className="container">
        {/* â”€â”€ Breadcrumb â”€â”€ */}
        <nav aria-label="Breadcrumb" className="vsh-pdp-breadcrumb">
          <ol className="vsh-pdp-crumb-list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#featured">Products</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="vsh-pdp-crumb-current">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* â”€â”€ Top Red-Gold Offer Banner â”€â”€ */}
        <section
          aria-label="Express Hyderabad delivery offer"
          className="vsh-pdp-banner"
        >
          <div className="vsh-pdp-banner-left">
            <span className="vsh-pdp-banner-pill">
              <MdBolt aria-hidden="true" />
              <span>Hyderabad Free Same-Day Express Delivery (2 Hrs)</span>
            </span>
            <p className="vsh-pdp-banner-title">
              Buy {product.name} Online in Hyderabad
            </p>
            <p className="vsh-pdp-banner-sub">
              100% authentic factory-sealed device with scratch QR verification.
              Free doorstep delivery across Banjara Hills, Jubilee Hills,
              Madhapur, HITEC City &amp; Gachibowli.
            </p>
          </div>

          <div className="vsh-pdp-banner-right">
            <div className="vsh-pdp-banner-price-box">
              <span className="vsh-pdp-banner-label">Special Offer</span>
              <div className="vsh-pdp-banner-prices">
                <strong>{formatINR(product.price)}</strong>
                <span>{formatINR(product.originalPrice)}</span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vsh-pdp-banner-btn"
            >
              <FaWhatsapp aria-hidden="true" />
              <span>Instant Order</span>
            </a>
          </div>
        </section>

        {/* â”€â”€ Main 2-Column Product Showcase â”€â”€ */}
        <section
          aria-labelledby="product-title"
          className="vsh-pdp-showcase"
          itemScope
          itemType="https://schema.org/Product"
        >
          {/* Left: Product Image & 3 Micro Trust Cards */}
          <div className="vsh-pdp-media-col">
            <div className="vsh-pdp-img-frame">
              <span className="vsh-pdp-badge-off">{discount}% OFF</span>
              <span className="vsh-pdp-badge-orig">
                <MdCheckCircle aria-hidden="true" />
                <span>100% Original</span>
              </span>
              <Image
                src={product.image}
                alt={product.alt}
                width={650}
                height={650}
                unoptimized
                priority
                itemProp="image"
                className="vsh-pdp-img"
              />
            </div>

            <ul className="vsh-pdp-trust-row">
              <li className="vsh-pdp-trust-card">
                <MdVerifiedUser
                  aria-hidden="true"
                  className="vsh-pdp-trust-icon"
                />
                <strong>QR Scan Code</strong>
                <span>Official Brand Seal</span>
              </li>
              <li className="vsh-pdp-trust-card">
                <MdLocalShipping
                  aria-hidden="true"
                  className="vsh-pdp-trust-icon"
                />
                <strong>Free 2-Hr Express</strong>
                <span>Across Hyderabad</span>
              </li>
              <li className="vsh-pdp-trust-card">
                <MdInventory2
                  aria-hidden="true"
                  className="vsh-pdp-trust-icon"
                />
                <strong>100% Discreet</strong>
                <span>Plain Outer Box</span>
              </li>
            </ul>
          </div>

          {/* Right: Buy Box */}
          <div className="vsh-pdp-buy-col">
            <div className="vsh-pdp-meta-top">
              <span className="vsh-pdp-brand-pill" itemProp="brand">
                Brand: {product.brand}
              </span>
              <span className="vsh-pdp-stock-pill">
                <MdCheckCircle aria-hidden="true" />
                <span>In Stock in Hyderabad</span>
              </span>
            </div>

            <h1 id="product-title" className="vsh-pdp-title" itemProp="name">
              {product.name}
            </h1>
            <meta itemProp="description" content={product.description} />

            <div
              className="vsh-pdp-rating-row"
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
              <span className="vsh-pdp-stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <MdStar key={idx} aria-hidden="true" />
                ))}
              </span>
              <strong>{product.rating}</strong>
              <span className="vsh-pdp-rating-count">
                • {product.reviewCount} Verified Hyderabad Buyers
              </span>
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
                <meta itemProp="name" content="Rahul M." />
              </div>
              <meta
                itemProp="reviewBody"
                content={`Ordered ${product.name} from VSH Vape Shop Hyderabad. 100% genuine QR-verified with free same-day delivery.`}
              />
            </div>

            {/* Price Box */}
            <div
              className="vsh-pdp-price-box"
              itemProp="offers"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <meta itemProp="priceCurrency" content="INR" />
              <meta itemProp="price" content={String(product.price)} />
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
              <div className="vsh-pdp-price-line">
                <span className="vsh-pdp-price-main">
                  {formatINR(product.price)}
                </span>
                <span className="vsh-pdp-price-old">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="vsh-pdp-save-pill">
                  You Save {formatINR(savings)} ({discount}% OFF)
                </span>
              </div>
              <p className="vsh-pdp-tax-note">
                Inclusive of all local dispatch taxes â€¢ Free express rider
                delivery on all orders in Hyderabad
              </p>
            </div>

            {/* Options / Flavors */}
            <div className="vsh-pdp-options-wrap">
              <span className="vsh-pdp-section-label">
                Available Options / Flavours:
              </span>
              <div
                className="vsh-pdp-options-list"
                role="radiogroup"
                aria-label="Select flavour or colour option"
              >
                {product.options.map((opt) => {
                  const active = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedOption(opt)}
                      className={`vsh-pdp-option-btn ${active ? "is-active" : ""}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Save */}
            <div className="vsh-pdp-qty-row">
              <span className="vsh-pdp-qty-label">Quantity:</span>
              <div className="vsh-pdp-qty-ctrl">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <MdRemove aria-hidden="true" />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                >
                  <MdAdd aria-hidden="true" />
                </button>
              </div>
              <span className="vsh-pdp-total">
                Total: <strong>{formatINR(totalAmount)}</strong>
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`vsh-pdp-save-btn ${saved ? "is-saved" : ""}`}
              >
                {saved ? (
                  <MdFavorite aria-hidden="true" />
                ) : (
                  <MdFavoriteBorder aria-hidden="true" />
                )}
                <span>{saved ? "Saved" : "Save"}</span>
              </button>
            </div>

            {/* Primary CTAs */}
            <div className="vsh-pdp-cta-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vsh-pdp-wa-cta"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, selectedOption, quantity);
                  setAddedToCart(true);
                  setCartOpen(true);
                }}
                className="vsh-pdp-cart-cta"
              >
                <MdShoppingBag aria-hidden="true" />
                <span>{addedToCart ? "Added to Cart" : "Add to Cart"}</span>
              </button>
            </div>

            {/* Delivery & Payment Bullets */}
            <ul className="vsh-pdp-dispatch-info">
              <li>
                <strong>Hyderabad Delivery:</strong> Free Same-Day 45â€“120
                Minutes (Banjara Hills, Jubilee Hills, Madhapur, HITEC City,
                Gachibowli &amp; All Areas)
              </li>
              <li>
                <strong>Payment Modes:</strong> Cash on Delivery (COD), UPI
                (GPay, PhonePe, Paytm) &amp; Cards
              </li>
              <li>
                <strong>WhatsApp &amp; Call Support:</strong>{" "}
                <a
                  href="tel:+919546694590"
                  style={{ color: "var(--color-primary)", fontWeight: 600 }}
                >
                  +91 95466 94590
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* â”€â”€ About & Specifications Grid â”€â”€ */}
        <section
          aria-label="Product details and technical specifications"
          className="vsh-pdp-details-grid"
        >
          {/* Left: About & Why Buy */}
          <article className="vsh-pdp-detail-card">
            <h2 className="vsh-pdp-card-heading">About {product.name}</h2>
            <p className="vsh-pdp-about-text">{product.description}</p>

            <h3 className="vsh-pdp-why-heading">
              Why Buy {product.name} from VSH Vape Shop Hyderabad?
            </h3>
            <ul className="vsh-pdp-why-list">
              <li>
                <strong>Free Local Express Delivery:</strong> Riders stationed
                across Banjara Hills, Madhapur, HITEC City &amp; Gachibowli
                deliver free within 2 hours.
              </li>
              <li>
                <strong>100% Genuine Guaranteed:</strong> Every unit carries an
                un-scratched QR code for official manufacturer verification.
              </li>
              <li>
                <strong>Complete Privacy:</strong> Packaged in a plain, opaque
                outer carton with discreet billing.
              </li>
              <li>
                <strong>Flexible Payments:</strong> Pay via instant UPI or Cash
                on Delivery on every order.
              </li>
            </ul>
          </article>

          {/* Right: Specifications Table */}
          <article className="vsh-pdp-detail-card">
            <h2 className="vsh-pdp-card-heading">
              <MdBolt aria-hidden="true" className="vsh-pdp-spec-icon" />
              <span>Product Specifications</span>
            </h2>
            <dl className="vsh-pdp-spec-table">
              <div className="vsh-pdp-spec-row">
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Capacity / Output</dt>
                <dd>{product.capacity}</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Nicotine / Compatibility</dt>
                <dd>{product.nicotine}</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Battery / Tech</dt>
                <dd>{product.battery}</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Authenticity</dt>
                <dd>100% QR Verified</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Dispatch Hub</dt>
                <dd>Hyderabad Express Hub</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Delivery Charge &amp; Time</dt>
                <dd>Free â€¢ 45â€“120 Minutes</dd>
              </div>
              <div className="vsh-pdp-spec-row">
                <dt>Packaging</dt>
                <dd>100% Discreet Box</dd>
              </div>
            </dl>
          </article>
        </section>

        {/* â”€â”€ Frequently Bought Together in Hyderabad â”€â”€ */}
        <section
          aria-labelledby="related-heading"
          className="vsh-pdp-related"
        >
          <header className="vsh-pdp-related-header">
            <div>
              <h2 id="related-heading" className="vsh-pdp-related-title">
                Frequently Bought Together in{" "}
                <span>Hyderabad</span>
              </h2>
              <p className="vsh-pdp-related-sub">
                Other trending authentic devices at VSH Vape Shop Hyderabad
              </p>
            </div>
            <Link href="/#featured" className="vsh-pdp-view-all">
              <span>View All Products</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </header>

          <ul className="vsh-pdp-related-grid">
            {relatedProducts.map((rel) => (
              <li key={rel.id}>
                <article className="vsh-pdp-rel-card">
                  <Link
                    href={`/products/${rel.slug}`}
                    className="vsh-pdp-rel-link"
                  >
                    <div className="vsh-pdp-rel-img-wrap">
                      <Image
                        src={rel.image}
                        alt={rel.alt}
                        width={360}
                        height={360}
                        unoptimized
                        className="vsh-pdp-rel-img"
                      />
                    </div>
                    <div className="vsh-pdp-rel-body">
                      <span className="vsh-pdp-rel-brand">{rel.brand}</span>
                      <h3 className="vsh-pdp-rel-name">{rel.name}</h3>
                      <div className="vsh-pdp-rel-prices">
                        <strong>{formatINR(rel.price)}</strong>
                        <span>{formatINR(rel.originalPrice)}</span>
                      </div>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <style>{`
        .vsh-pdp-main {
          background-color: var(--color-white);
          padding: 24px 0 clamp(48px, 6vw, 80px);
        }

        .vsh-pdp-breadcrumb {
          margin-bottom: 18px;
        }

        .vsh-pdp-crumb-list {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .vsh-pdp-crumb-list a:hover {
          color: var(--color-primary);
        }

        .vsh-pdp-crumb-current {
          color: var(--color-primary);
          font-weight: 600;
        }

        /* â”€â”€ Top Offer Banner â”€â”€ */
        .vsh-pdp-banner {
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 65%,
            #680101 100%
          );
          border-radius: var(--radius-md);
          padding: clamp(18px, 3vw, 26px) clamp(20px, 3.5vw, 32px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
          flex-wrap: wrap;
          box-shadow: 0 8px 24px rgba(169, 1, 2, 0.16);
        }

        .vsh-pdp-banner-left {
          max-width: 640px;
        }

        .vsh-pdp-banner-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(243, 193, 90, 0.5);
          color: #f3c15a;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .vsh-pdp-banner-title {
          font-size: clamp(1.1rem, 2.2vw, 1.45rem);
          font-weight: 800;
          color: var(--color-white);
          margin-bottom: 4px;
          line-height: 1.25;
        }

        .vsh-pdp-banner-sub {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.55;
        }

        .vsh-pdp-banner-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .vsh-pdp-banner-price-box {
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(243, 193, 90, 0.35);
          text-align: center;
        }

        .vsh-pdp-banner-label {
          display: block;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.8);
        }

        .vsh-pdp-banner-prices {
          display: flex;
          align-items: baseline;
          gap: 6px;
        }

        .vsh-pdp-banner-prices strong {
          font-size: 1.2rem;
          font-weight: 800;
          color: #f3c15a;
        }

        .vsh-pdp-banner-prices span {
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.65);
          text-decoration: line-through;
        }

        .vsh-pdp-banner-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 12px 20px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--color-gold) 0%, #d49524 100%);
          color: var(--color-white);
          font-size: 0.875rem;
          font-weight: 700;
          box-shadow: 0 4px 14px rgba(166, 113, 21, 0.4);
          transition: transform 0.2s ease;
        }

        .vsh-pdp-banner-btn:hover {
          transform: translateY(-2px);
        }

        /* â”€â”€ Main 2-Col Showcase â”€â”€ */
        .vsh-pdp-showcase {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: clamp(24px, 4vw, 44px);
          padding: clamp(20px, 3vw, 32px);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          background: var(--color-white);
          margin-bottom: 28px;
          align-items: start;
        }

        .vsh-pdp-img-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: #fafafa;
          border: 1px solid var(--color-gray);
          margin-bottom: 14px;
        }

        .vsh-pdp-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .vsh-pdp-badge-off {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          padding: 5px 11px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.72rem;
          font-weight: 700;
        }

        .vsh-pdp-badge-orig {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 11px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(166, 113, 21, 0.4);
          color: var(--color-primary);
          font-size: 0.72rem;
          font-weight: 700;
        }

        .vsh-pdp-trust-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .vsh-pdp-trust-card {
          padding: 12px 10px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-sm);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }

        .vsh-pdp-trust-icon {
          font-size: 1.2rem;
          color: var(--color-gold-dark);
          margin-bottom: 2px;
        }

        .vsh-pdp-trust-card strong {
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--color-text);
        }

        .vsh-pdp-trust-card span {
          font-size: 0.67rem;
          color: var(--color-text-muted);
        }

        /* â”€â”€ Buy Column â”€â”€ */
        .vsh-pdp-meta-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }

        .vsh-pdp-brand-pill {
          padding: 4px 12px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .vsh-pdp-stock-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-gold-dark);
        }

        .vsh-pdp-title {
          font-size: clamp(1.4rem, 2.8vw, 2rem);
          font-weight: 800;
          color: var(--color-text);
          line-height: 1.22;
          margin-bottom: 10px;
        }

        .vsh-pdp-rating-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 18px;
          font-size: 0.84rem;
        }

        .vsh-pdp-stars {
          display: inline-flex;
          color: var(--color-gold);
          font-size: 1.05rem;
        }

        .vsh-pdp-rating-count {
          color: var(--color-text-muted);
        }

        .vsh-pdp-price-box {
          padding: 16px 18px;
          border-radius: var(--radius-md);
          background: #fffaf7;
          border: 1px solid rgba(166, 113, 21, 0.25);
          margin-bottom: 20px;
        }

        .vsh-pdp-price-line {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 6px;
        }

        .vsh-pdp-price-main {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--color-primary);
        }

        .vsh-pdp-price-old {
          font-size: 1rem;
          color: var(--color-mid-gray);
          text-decoration: line-through;
        }

        .vsh-pdp-save-pill {
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.72rem;
          font-weight: 700;
        }

        .vsh-pdp-tax-note {
          font-size: 0.76rem;
          color: var(--color-text-muted);
        }

        .vsh-pdp-options-wrap {
          margin-bottom: 20px;
        }

        .vsh-pdp-section-label {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-dark-gray);
          margin-bottom: 10px;
        }

        .vsh-pdp-options-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vsh-pdp-option-btn {
          padding: 7px 14px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          border: 1.5px solid var(--color-gray);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-dark-gray);
          transition: all 0.2s ease;
        }

        .vsh-pdp-option-btn:hover {
          border-color: var(--color-gold);
        }

        .vsh-pdp-option-btn.is-active {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: var(--color-white);
        }

        .vsh-pdp-qty-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 20px;
        }

        .vsh-pdp-qty-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-text);
        }

        .vsh-pdp-qty-ctrl {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 6px 12px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-full);
        }

        .vsh-pdp-qty-ctrl button {
          display: flex;
          align-items: center;
          color: var(--color-primary);
          font-size: 1rem;
        }

        .vsh-pdp-qty-ctrl span {
          font-size: 0.875rem;
          font-weight: 700;
          min-width: 18px;
          text-align: center;
        }

        .vsh-pdp-total {
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }

        .vsh-pdp-total strong {
          color: var(--color-text);
        }

        .vsh-pdp-save-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-full);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--color-dark-gray);
        }

        .vsh-pdp-save-btn.is-saved {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }

        .vsh-pdp-cta-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 20px;
        }

        .vsh-pdp-wa-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 20px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.9rem;
          font-weight: 700;
          box-shadow: 0 4px 16px rgba(169, 1, 2, 0.25);
          transition: transform 0.2s ease;
        }

        .vsh-pdp-wa-cta:hover {
          transform: translateY(-2px);
        }

        .vsh-pdp-cart-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 20px;
          border-radius: var(--radius-full);
          background: var(--color-white);
          color: var(--color-text);
          border: 1.5px solid var(--color-gold);
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.9rem;
          font-weight: 700;
          transition: background-color 0.2s ease;
        }

        .vsh-pdp-cart-cta:hover {
          background: #fff9f2;
        }

        .vsh-pdp-dispatch-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 16px;
          border-top: 1px solid var(--color-gray);
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .vsh-pdp-dispatch-info strong {
          color: var(--color-text);
        }

        /* â”€â”€ About & Specs Grid â”€â”€ */
        .vsh-pdp-details-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
          margin-bottom: 44px;
        }

        .vsh-pdp-detail-card {
          padding: 26px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          background: var(--color-white);
        }

        .vsh-pdp-card-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: 14px;
        }

        .vsh-pdp-spec-icon {
          color: var(--color-gold);
        }

        .vsh-pdp-about-text {
          font-size: 0.875rem;
          line-height: 1.7;
          color: var(--color-text-muted);
          margin-bottom: 20px;
        }

        .vsh-pdp-why-heading {
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 12px;
        }

        .vsh-pdp-why-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .vsh-pdp-why-list li {
          font-size: 0.83rem;
          line-height: 1.6;
          color: var(--color-text-muted);
          padding-left: 12px;
          border-left: 2.5px solid var(--color-gold);
        }

        .vsh-pdp-why-list strong {
          color: var(--color-text);
        }

        .vsh-pdp-spec-table {
          display: flex;
          flex-direction: column;
        }

        .vsh-pdp-spec-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 11px 0;
          border-bottom: 1px solid var(--color-gray);
          font-size: 0.825rem;
        }

        .vsh-pdp-spec-row:last-child {
          border-bottom: none;
        }

        .vsh-pdp-spec-row dt {
          color: var(--color-text-muted);
        }

        .vsh-pdp-spec-row dd {
          font-weight: 600;
          color: var(--color-text);
          text-align: right;
        }

        /* â”€â”€ Frequently Bought Together â”€â”€ */
        .vsh-pdp-related-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 22px;
          flex-wrap: wrap;
        }

        .vsh-pdp-related-title {
          font-size: clamp(1.25rem, 2.5vw, 1.65rem);
          font-weight: 800;
          color: var(--color-text);
        }

        .vsh-pdp-related-title span {
          color: var(--color-gold);
        }

        .vsh-pdp-related-sub {
          font-size: 0.84rem;
          color: var(--color-text-muted);
          margin-top: 4px;
        }

        .vsh-pdp-view-all {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .vsh-pdp-related-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .vsh-pdp-rel-card {
          height: 100%;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--color-white);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .vsh-pdp-rel-card:hover {
          transform: translateY(-3px);
          border-color: var(--color-gold);
        }

        .vsh-pdp-rel-link {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .vsh-pdp-rel-img-wrap {
          aspect-ratio: 1 / 1;
          background: #fafafa;
          overflow: hidden;
        }

        .vsh-pdp-rel-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .vsh-pdp-rel-body {
          padding: 14px;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 4px;
        }

        .vsh-pdp-rel-brand {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-gold-dark);
        }

        .vsh-pdp-rel-name {
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--color-text);
          line-height: 1.35;
          margin-bottom: 6px;
        }

        .vsh-pdp-rel-prices {
          margin-top: auto;
          display: flex;
          align-items: baseline;
          gap: 6px;
        }

        .vsh-pdp-rel-prices strong {
          font-size: 0.95rem;
          color: var(--color-primary);
        }

        .vsh-pdp-rel-prices span {
          font-size: 0.74rem;
          color: var(--color-mid-gray);
          text-decoration: line-through;
        }

        /* â”€â”€ Responsive Breakpoints â”€â”€ */
        @media (max-width: 960px) {
          .vsh-pdp-showcase,
          .vsh-pdp-details-grid {
            grid-template-columns: 1fr;
          }
          .vsh-pdp-related-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .vsh-pdp-cta-row {
            grid-template-columns: 1fr;
          }
          .vsh-pdp-trust-card {
            padding: 10px 6px;
          }
          .vsh-pdp-detail-card {
            padding: 18px;
          }
          .vsh-pdp-related-grid {
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
}
