"use client";
import { useShop } from "@/context/ShopContext";

export function DynamicPhoneText() {
  const { siteContact } = useShop();
  return <span data-phone>{siteContact.phone}</span>;
}

export function DynamicWhatsAppLink({
  message,
  className,
  style,
  ariaLabel,
  children,
}) {
  const { getWhatsappHref } = useShop();

  return (
    <a
      href={getWhatsappHref(message)}
      data-whatsapp-link
      data-whatsapp-text={message}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
