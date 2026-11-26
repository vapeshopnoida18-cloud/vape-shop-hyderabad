"use client";
import { ShopProvider } from "@/context/ShopContext";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Providers({ children }) {
  return (
    <ShopProvider>
      {children}
      <FloatingWhatsApp />
    </ShopProvider>
  );
}
