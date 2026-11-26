"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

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
