"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  MdAdd,
  MdClose,
  MdDeleteOutline,
  MdFavorite,
  MdFavoriteBorder,
  MdMenu,
  MdRemove,
  MdSearch,
  MdShoppingCart,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { formatINR, products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#featured", badge: "HOT" },
  { label: "Brands", href: "/#featured" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchWrapRef = useRef(null);

  const {
    wishlistIds,
    toggleWishlist,
    cartItems,
    addToCart,
    updateCartQty,
    removeFromCart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    siteContact,
    getWhatsappHref,
  } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmedQuery) ||
            p.brand.toLowerCase().includes(trimmedQuery) ||
            p.category.toLowerCase().includes(trimmedQuery) ||
            p.options.some((opt) => opt.toLowerCase().includes(trimmedQuery))
        )
        .slice(0, 6)
    : [];

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const cartWhatsappUrl = getWhatsappHref(
    `Hi VSH Vape Shop Hyderabad, I want to order:\n${cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.option}) x ${item.quantity} = ${formatINR(item.price * item.quantity)}`
      )
      .join("\n")}\nTotal: ${formatINR(cartSubtotal)} (Free Hyderabad Delivery)`
  );
  const navWhatsappMsg = "Hi, I want to order vapes from VSH Vape Shop Hyderabad";

  return (
    <>
      <header
        role="banner"
        className={`vsh-navbar ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="container vsh-navbar-inner">
          {/* â”€â”€ Logo â”€â”€ */}
          <Link
            href="/"
            aria-label="VSH Vape Shop Hyderabad – Home"
            className="vsh-nav-logo-link"
          >
            <Image
              src="/VSH Vape Shop Hyderabad Logo.png?v=2"
              alt="VSH Vape Shop Hyderabad Logo"
              width={210}
              height={60}
              unoptimized
              className="vsh-nav-logo"
              priority
            />
          </Link>

          {/* â”€â”€ Desktop Nav â”€â”€ */}
          <nav aria-label="Main navigation" className="vsh-desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="vsh-nav-link"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="vsh-nav-badge">{link.badge}</span>
                )}
              </Link>
            ))}
          </nav>

          {/* â”€â”€ Right Actions â”€â”€ */}
          <div className="vsh-nav-actions">
            {/* Real-Time Search */}
            <div ref={searchWrapRef} className="vsh-search-wrap">
              {searchOpen ? (
                <div className="vsh-search-box">
                  <MdSearch aria-hidden="true" className="vsh-search-icon" />
                  <input
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search vapes, Elfbar, Caliburn..."
                    aria-label="Search vapes, brands, and flavours"
                    className="vsh-search-input"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    aria-label="Close search"
                    className="vsh-search-close"
                  >
                    <MdClose aria-hidden="true" />
                  </button>

                  {/* Live Search Results Dropdown */}
                  {trimmedQuery.length > 0 && (
                    <div
                      className="vsh-search-dropdown"
                      role="region"
                      aria-label="Search results"
                    >
                      {searchResults.length > 0 ? (
                        <ul>
                          {searchResults.map((item) => (
                            <li key={item.id}>
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => {
                                  setSearchOpen(false);
                                  setSearchQuery("");
                                }}
                                className="vsh-search-result-item"
                              >
                                <Image
                                  src={item.image}
                                  alt={item.alt}
                                  width={44}
                                  height={44}
                                  unoptimized
                                  className="vsh-search-thumb"
                                />
                                <div className="vsh-search-meta">
                                  <span className="vsh-search-name">
                                    {item.name}
                                  </span>
                                  <span className="vsh-search-brand">
                                    {item.brand} • {item.category}
                                  </span>
                                </div>
                                <strong className="vsh-search-price">
                                  {formatINR(item.price)}
                                </strong>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="vsh-search-empty">
                          No products found for &ldquo;{searchQuery}&rdquo;
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open product search"
                  className="vsh-icon-btn"
                >
                  <MdSearch aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Real-Time Wishlist */}
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setWishlistOpen(true);
              }}
              aria-label={`Open wishlist (${wishlistIds.length} saved items)`}
              className="vsh-icon-btn"
            >
              {wishlistIds.length > 0 ? (
                <MdFavorite
                  aria-hidden="true"
                  style={{ color: "var(--color-primary)" }}
                />
              ) : (
                <MdFavoriteBorder aria-hidden="true" />
              )}
              <span className="vsh-count-badge">{wishlistIds.length}</span>
            </button>

            {/* Real-Time Cart */}
            <button
              type="button"
              onClick={() => {
                setWishlistOpen(false);
                setCartOpen(true);
              }}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="vsh-icon-btn"
            >
              <MdShoppingCart aria-hidden="true" />
              <span className="vsh-count-badge">{cartCount}</span>
            </button>

            {/* WhatsApp CTA - Full button on desktop, icon-only on mobile */}
            <a
              href={getWhatsappHref(navWhatsappMsg)}
              data-whatsapp-link
              data-whatsapp-text={navWhatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              className="btn btn-gold btn-sm vsh-wa-nav-btn"
            >
              <FaWhatsapp aria-hidden="true" />
              <span className="vsh-wa-label">WhatsApp Order</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="vsh-hamburger-btn"
            >
              {menuOpen ? (
                <MdClose aria-hidden="true" />
              ) : (
                <MdMenu aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* â”€â”€ Mobile Menu â”€â”€ */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="vsh-mobile-menu"
          >
            {/* Mobile Real-Time Search */}
            <div className="vsh-mobile-search">
              <MdSearch aria-hidden="true" className="vsh-search-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vapes, brands, flavours..."
                aria-label="Search products on mobile"
                className="vsh-search-input"
              />
            </div>

            {trimmedQuery.length > 0 && (
              <div className="vsh-mobile-search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={() => {
                        setMenuOpen(false);
                        setSearchQuery("");
                      }}
                      className="vsh-search-result-item"
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={40}
                        height={40}
                        unoptimized
                        className="vsh-search-thumb"
                      />
                      <div className="vsh-search-meta">
                        <span className="vsh-search-name">{item.name}</span>
                        <span className="vsh-search-brand">{item.brand}</span>
                      </div>
                      <strong className="vsh-search-price">
                        {formatINR(item.price)}
                      </strong>
                    </Link>
                  ))
                ) : (
                  <p className="vsh-search-empty">
                    No products found for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>
            )}

            <ul className="vsh-mobile-nav-list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="vsh-mobile-nav-link"
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="vsh-nav-badge">{link.badge}</span>
                    )}
                  </Link>
                </li>
              ))}
              <li style={{ marginTop: "10px" }}>
                <a
                  href={getWhatsappHref(navWhatsappMsg)}
                  data-whatsapp-link
                  data-whatsapp-text={navWhatsappMsg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <FaWhatsapp aria-hidden="true" />
                  <span>WhatsApp Order</span>
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* â”€â”€ Wishlist Slide-Over Drawer â”€â”€ */}
      {wishlistOpen && (
        <div
          className="vsh-drawer-backdrop"
          onClick={() => setWishlistOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Wishlist drawer"
        >
          <aside
            className="vsh-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vsh-drawer-header">
              <h2>Saved Wishlist ({wishlistedProducts.length})</h2>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="vsh-drawer-close"
              >
                <MdClose aria-hidden="true" />
              </button>
            </div>

            <div className="vsh-drawer-body">
              {wishlistedProducts.length === 0 ? (
                <div className="vsh-drawer-empty">
                  <MdFavoriteBorder
                    aria-hidden="true"
                    className="vsh-drawer-empty-icon"
                  />
                  <p>Your wishlist is empty.</p>
                  <Link
                    href="/#featured"
                    onClick={() => setWishlistOpen(false)}
                    className="btn btn-primary btn-sm"
                  >
                    Explore Vapes
                  </Link>
                </div>
              ) : (
                <ul className="vsh-drawer-list">
                  {wishlistedProducts.map((item) => (
                    <li key={item.id} className="vsh-drawer-item">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={60}
                        height={60}
                        unoptimized
                        className="vsh-drawer-thumb"
                      />
                      <div className="vsh-drawer-info">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setWishlistOpen(false)}
                          className="vsh-drawer-name"
                        >
                          {item.name}
                        </Link>
                        <span className="vsh-drawer-price">
                          {formatINR(item.price)}
                        </span>
                        <div className="vsh-drawer-item-actions">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(item, item.options[0], 1);
                              setWishlistOpen(false);
                              setCartOpen(true);
                            }}
                            className="vsh-drawer-move-btn"
                          >
                            Move to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-label={`Remove ${item.name} from wishlist`}
                            className="vsh-drawer-del-btn"
                          >
                            <MdDeleteOutline aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* â”€â”€ Shopping Cart Slide-Over Drawer â”€â”€ */}
      {cartOpen && (
        <div
          className="vsh-drawer-backdrop"
          onClick={() => setCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          <aside
            className="vsh-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vsh-drawer-header">
              <h2>Your Cart ({cartCount})</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="vsh-drawer-close"
              >
                <MdClose aria-hidden="true" />
              </button>
            </div>

            <div className="vsh-drawer-body">
              {cartItems.length === 0 ? (
                <div className="vsh-drawer-empty">
                  <MdShoppingCart
                    aria-hidden="true"
                    className="vsh-drawer-empty-icon"
                  />
                  <p>Your cart is empty.</p>
                  <Link
                    href="/#featured"
                    onClick={() => setCartOpen(false)}
                    className="btn btn-primary btn-sm"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <ul className="vsh-drawer-list">
                  {cartItems.map((item) => (
                    <li
                      key={`${item.id}-${item.option}`}
                      className="vsh-drawer-item"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        unoptimized
                        className="vsh-drawer-thumb"
                      />
                      <div className="vsh-drawer-info">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="vsh-drawer-name"
                        >
                          {item.name}
                        </Link>
                        <span className="vsh-drawer-opt">{item.option}</span>
                        <div className="vsh-drawer-qty-line">
                          <div className="vsh-drawer-qty-ctrl">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateCartQty(item.id, item.option, -1)
                              }
                            >
                              <MdRemove aria-hidden="true" />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateCartQty(item.id, item.option, 1)
                              }
                            >
                              <MdAdd aria-hidden="true" />
                            </button>
                          </div>
                          <strong className="vsh-drawer-price">
                            {formatINR(item.price * item.quantity)}
                          </strong>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.id, item.option)
                            }
                            aria-label={`Remove ${item.name}`}
                            className="vsh-drawer-del-btn"
                          >
                            <MdDeleteOutline aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="vsh-drawer-footer">
                <div className="vsh-drawer-sub-row">
                  <span>Delivery (Hyderabad)</span>
                  <strong style={{ color: "#15803d" }}>FREE</strong>
                </div>
                <div className="vsh-drawer-total-row">
                  <span>Total Amount</span>
                  <strong>{formatINR(cartSubtotal)}</strong>
                </div>
                <a
                  href={cartWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vsh-drawer-checkout-btn"
                >
                  <FaWhatsapp aria-hidden="true" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      )}

      <style>{`
        .vsh-navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background-color: var(--color-white);
          border-bottom: 1px solid var(--color-gray);
          transition: box-shadow 0.3s ease;
        }

        .vsh-navbar.is-scrolled {
          box-shadow: var(--shadow-md);
        }

        .vsh-navbar-inner {
          display: flex;
          align-items: center;
          gap: 20px;
          height: 72px;
        }

        .vsh-nav-logo-link {
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .vsh-nav-logo {
          object-fit: contain;
          height: 48px;
          width: auto;
          border-radius: 8px;
          border: 1px solid rgba(166, 113, 21, 0.35);
          box-shadow: 0 2px 8px rgba(169, 1, 2, 0.12);
        }

        .vsh-desktop-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          flex: 1;
          justify-content: center;
        }

        .vsh-nav-link {
          padding: 8px 14px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-dark-gray);
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease, background-color 0.2s ease;
          white-space: nowrap;
        }

        .vsh-nav-link:hover {
          color: var(--color-primary);
          background-color: var(--color-off-white);
        }

        .vsh-nav-badge {
          background: var(--color-primary);
          color: #f3c15a;
          font-size: 0.6rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          letter-spacing: 0.08em;
        }

        .vsh-nav-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          margin-left: auto;
        }

        .vsh-search-wrap {
          position: relative;
        }

        .vsh-search-box {
          display: flex;
          align-items: center;
          border: 2px solid var(--color-primary);
          border-radius: var(--radius-full);
          padding: 6px 14px;
          gap: 8px;
          background: var(--color-white);
          position: relative;
        }

        .vsh-search-icon {
          font-size: 1.1rem;
          color: var(--color-mid-gray);
          flex-shrink: 0;
        }

        .vsh-search-input {
          border: none;
          outline: none;
          font-family: var(--font-poppins, Poppins, sans-serif);
          font-size: 0.84rem;
          width: 210px;
          color: var(--color-text);
          background: transparent;
        }

        .vsh-search-close {
          display: flex;
          align-items: center;
          color: var(--color-mid-gray);
          font-size: 1.1rem;
        }

        .vsh-search-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 340px;
          background: var(--color-white);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          z-index: 80;
        }

        .vsh-search-result-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-bottom: 1px solid var(--color-gray);
          transition: background-color 0.15s ease;
        }

        .vsh-search-result-item:hover {
          background-color: #fffaf7;
        }

        .vsh-search-thumb {
          width: 42px;
          height: 42px;
          border-radius: var(--radius-sm);
          object-fit: cover;
          flex-shrink: 0;
        }

        .vsh-search-meta {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .vsh-search-name {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .vsh-search-brand {
          font-size: 0.68rem;
          color: var(--color-text-muted);
        }

        .vsh-search-price {
          font-size: 0.82rem;
          color: var(--color-primary);
          font-weight: 700;
          flex-shrink: 0;
        }

        .vsh-search-empty {
          padding: 16px;
          text-align: center;
          font-size: 0.82rem;
          color: var(--color-text-muted);
        }

        .vsh-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--color-light-gray);
          color: var(--color-dark-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          position: relative;
          transition: background-color 0.2s ease;
        }

        .vsh-icon-btn:hover {
          background: var(--color-gray);
        }

        .vsh-count-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          min-width: 17px;
          height: 17px;
          padding: 0 4px;
          border-radius: 50%;
          background: var(--color-primary);
          color: var(--color-white);
          font-size: 0.62rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .vsh-hamburger-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          background: var(--color-light-gray);
          color: var(--color-dark-gray);
          display: none;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
        }

        /* â”€â”€ Mobile Menu â”€â”€ */
        .vsh-mobile-menu {
          background: var(--color-white);
          border-top: 1px solid var(--color-gray);
          padding: 16px var(--container-px) 20px;
        }

        .vsh-mobile-search {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border: 1.5px solid var(--color-primary);
          border-radius: var(--radius-full);
          margin-bottom: 12px;
        }

        .vsh-mobile-search .vsh-search-input {
          width: 100%;
        }

        .vsh-mobile-search-results {
          margin-bottom: 12px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .vsh-mobile-nav-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .vsh-mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 14px;
          border-radius: var(--radius-sm);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--color-dark-gray);
        }

        .vsh-mobile-nav-link:hover {
          background: var(--color-off-white);
          color: var(--color-primary);
        }

        /* â”€â”€ Slide-over Drawers (Wishlist & Cart) â”€â”€ */
        .vsh-drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          z-index: 100;
          display: flex;
          justify-content: flex-end;
        }

        .vsh-drawer {
          width: min(400px, 100vw);
          height: 100%;
          background: var(--color-white);
          display: flex;
          flex-direction: column;
          box-shadow: -8px 0 32px rgba(0, 0, 0, 0.18);
        }

        .vsh-drawer-header {
          padding: 18px 20px;
          border-bottom: 1px solid var(--color-gray);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .vsh-drawer-header h2 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-text);
        }

        .vsh-drawer-close {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--color-light-gray);
          color: var(--color-dark-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .vsh-drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 16px 20px;
        }

        .vsh-drawer-empty {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: var(--color-text-muted);
          text-align: center;
        }

        .vsh-drawer-empty-icon {
          font-size: 2.5rem;
          color: var(--color-gold);
        }

        .vsh-drawer-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .vsh-drawer-item {
          display: flex;
          gap: 12px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--color-gray);
        }

        .vsh-drawer-thumb {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-sm);
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid var(--color-gray);
        }

        .vsh-drawer-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .vsh-drawer-name {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--color-text);
          line-height: 1.3;
        }

        .vsh-drawer-opt {
          font-size: 0.72rem;
          color: var(--color-text-muted);
        }

        .vsh-drawer-price {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .vsh-drawer-item-actions,
        .vsh-drawer-qty-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 4px;
        }

        .vsh-drawer-move-btn {
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: var(--color-white);
          font-size: 0.72rem;
          font-weight: 600;
        }

        .vsh-drawer-qty-ctrl {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 3px 10px;
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
        }

        .vsh-drawer-qty-ctrl button {
          display: flex;
          color: var(--color-primary);
        }

        .vsh-drawer-del-btn {
          color: var(--color-mid-gray);
          font-size: 1.15rem;
          display: flex;
        }

        .vsh-drawer-del-btn:hover {
          color: var(--color-primary);
        }

        .vsh-drawer-footer {
          padding: 16px 20px 22px;
          border-top: 1px solid var(--color-gray);
          background: #fffaf7;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .vsh-drawer-sub-row,
        .vsh-drawer-total-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
        }

        .vsh-drawer-total-row {
          font-size: 1rem;
          color: var(--color-text);
          padding-top: 6px;
          border-top: 1px solid var(--color-gray);
        }

        .vsh-drawer-checkout-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 20px;
          border-radius: var(--radius-full);
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            var(--color-primary-dark) 100%
          );
          color: var(--color-white);
          font-size: 0.9rem;
          font-weight: 700;
          margin-top: 4px;
        }

        /* -- Responsive Breakpoints -- */
        @media (max-width: 1023px) {
          .vsh-desktop-nav {
            display: none;
          }
          .vsh-hamburger-btn {
            display: flex;
          }
        }

        @media (max-width: 767px) {
          /* Hide the expanding search box, keep just icon */
          .vsh-search-wrap {
            display: none;
          }
          /* Show WhatsApp as icon-only circle on mobile */
          .vsh-wa-nav-btn {
            width: 38px !important;
            height: 38px !important;
            padding: 0 !important;
            border-radius: 50% !important;
            min-width: unset !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            font-size: 1.15rem !important;
          }
          .vsh-wa-label {
            display: none !important;
          }
          .vsh-navbar-inner {
            gap: 6px;
            padding: 0 12px;
          }
          .vsh-nav-actions {
            gap: 2px;
          }
          .vsh-icon-btn {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 480px) {
          .vsh-nav-logo {
            height: 38px;
          }
          .vsh-icon-btn {
            width: 36px;
            height: 36px;
            font-size: 1.1rem;
          }
          .vsh-wa-nav-btn {
            width: 36px !important;
            height: 36px !important;
            font-size: 1.1rem !important;
          }
          .vsh-hamburger-btn {
            width: 36px;
            height: 36px;
            font-size: 1.25rem;
          }
        }
              `}</style>
    </>
  );
}
