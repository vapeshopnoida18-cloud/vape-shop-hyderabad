"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

const SITE_NUMBER_API =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-hyd";

const DEFAULT_CONTACT = {
  phone: "+91 95466 94590",
  tel: "+919546694590",
  whatsappDigits: "919546694590",
};

function normalizeContact(data) {
  if (!data || typeof data !== "object") return null;
  const phone =
    typeof data.phone === "string" && data.phone.trim()
      ? data.phone.trim()
      : DEFAULT_CONTACT.phone;
  const tel =
    (typeof data.tel === "string" && data.tel.trim()
      ? data.tel.trim()
      : phone.replace(/[^\d+]/g, "")) || DEFAULT_CONTACT.tel;
  const whatsappDigits =
    (typeof data.whatsappDigits === "string" && data.whatsappDigits.trim()
      ? data.whatsappDigits.trim()
      : (typeof data.whatsapp === "string" ? data.whatsapp : phone).replace(
          /\D/g,
          ""
        )) || DEFAULT_CONTACT.whatsappDigits;

  return { phone, tel, whatsappDigits };
}

export function ShopProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [siteContact, setSiteContact] = useState(DEFAULT_CONTACT);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const savedWish = localStorage.getItem("vsh_wishlist");
      const savedCart = localStorage.getItem("vsh_cart");
      if (savedWish) setWishlistIds(JSON.parse(savedWish));
      if (savedCart) setCartItems(JSON.parse(savedCart));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Sync dynamic phone & WhatsApp number from hostingersite API + embed.js event
  useEffect(() => {
    let active = true;

    const handleLoaded = (event) => {
      if (!active) return;
      const normalized = normalizeContact(event?.detail);
      if (normalized) setSiteContact(normalized);
    };

    window.addEventListener("siteNumberLoaded", handleLoaded);

    fetch(`${SITE_NUMBER_API}?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const normalized = normalizeContact(data);
        if (normalized) setSiteContact(normalized);
      })
      .catch(() => {
        // Keep default fallback if external API is temporarily unreachable
      });

    return () => {
      active = false;
      window.removeEventListener("siteNumberLoaded", handleLoaded);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("vsh_wishlist", JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("vsh_cart", JSON.stringify(cartItems));
    } catch {}
  }, [cartItems, hydrated]);

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId) => wishlistIds.includes(productId);

  const addToCart = (product, option = null, qty = 1) => {
    const selectedOpt = option || product.options?.[0] || "Standard";
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === product.id && item.option === selectedOpt
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(20, updated[idx].quantity + qty),
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          option: selectedOpt,
          quantity: qty,
        },
      ];
    });
  };

  const updateCartQty = (id, option, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.option === option
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id, option) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.option === option))
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const getTelHref = () => `tel:${siteContact.tel}`;

  const getWhatsappHref = (message) =>
    message
      ? `https://wa.me/${siteContact.whatsappDigits}?text=${encodeURIComponent(
          message
        )}`
      : `https://wa.me/${siteContact.whatsappDigits}`;

  return (
    <ShopContext.Provider
      value={{
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        cartItems,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        siteContact,
        getTelHref,
        getWhatsappHref,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return ctx;
}
