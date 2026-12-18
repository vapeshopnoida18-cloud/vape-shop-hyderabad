import "./globals.css";
import Script from "next/script";
import Providers from "@/components/Providers";
// Font loaded via globals.css @import for sandbox compatibility

export const metadata = {
  metadataBase: new URL("https://www.vapeshopshyderabad.com"),
  title:
    "Vape Shop Hyderabad | #1 Vape Store in Hyderabad – Free 2-Hr Delivery (VSH)",
  description:
    "Vape Shop Hyderabad (VSH) is Hyderabad's #1 online vape shop. Buy 100% QR-verified disposable vapes, pod systems, IQOS ILUMA, e-liquids & nic salts with free 2-hour delivery across Hyderabad.",
  keywords: [
    "vape shop hyderabad",
    "best vape shop in hyderabad",
    "vape store hyderabad",
    "vape shop near me hyderabad",
    "vape shop",
    "best vape shop",
    "vapes in hyderabad",
    "buy vapes hyderabad",
    "vape delivery hyderabad",
    "same day vape delivery hyderabad",
    "online vape store hyderabad",
    "disposable vapes hyderabad",
    "pod system hyderabad",
    "e-liquid hyderabad",
    "nic salt hyderabad",
    "vaping hyderabad",
    "VSH vape shop",
    "elfbar hyderabad",
    "elfbar trio 40k hyderabad",
    "elfbar ice king 40k hyderabad",
    "iget vape hyderabad",
    "iget move b50000 hyderabad",
    "iqos iluma hyderabad",
    "iqos terea hyderabad",
    "iqos terea sticks hyderabad",
    "caliburn hyderabad",
    "vgod hyderabad",
    "nasty juice hyderabad",
  ],
  authors: [{ name: "VSH Vape Shop Hyderabad" }],
  creator: "VSH Vape Shop Hyderabad",
  publisher: "VSH Vape Shop Hyderabad",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com",
    siteName: "VSH Vape Shop Hyderabad",
    title:
      "Vape Shop Hyderabad | #1 Vape Store in Hyderabad – Free 2-Hr Delivery (VSH)",
    description:
      "Vape Shop Hyderabad (VSH) – Shop 100% QR-verified disposable vapes, pod systems, IQOS ILUMA & e-liquids in Hyderabad with free 2-hour delivery.",
    images: [
      {
        url: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
        width: 1200,
        height: 630,
        alt: "VSH Vape Shop Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vape Shop Hyderabad | #1 Vape Store in Hyderabad – Free 2-Hr Delivery (VSH)",
    description:
      "Vape Shop Hyderabad (VSH) – Shop 100% QR-verified disposable vapes, pod systems, IQOS ILUMA & e-liquids in Hyderabad with free 2-hour delivery.",
    images: [
      "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#a90102",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.vapeshopshyderabad.com/#website",
                  name: "Vape Shop Hyderabad – VSH",
                  alternateName: [
                    "VSH Vape Shop Hyderabad",
                    "Vape Shops Hyderabad",
                    "Vape Store Hyderabad",
                  ],
                  description:
                    "Official online store for VSH Vape Shop Hyderabad — 100% QR-verified disposable vapes, pod systems, IQOS ILUMA & TEREA sticks, and nic salts with free 2-hour delivery across Hyderabad.",
                  url: "https://www.vapeshopshyderabad.com",
                  inLanguage: "en-IN",
                  publisher: {
                    "@id": "https://www.vapeshopshyderabad.com/#store",
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target:
                      "https://www.vapeshopshyderabad.com/?q={search_term_string}#featured",
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "Store",
                  "@id": "https://www.vapeshopshyderabad.com/#store",
                  name: "VSH Vape Shop Hyderabad",
                  alternateName: "Vape Shop Hyderabad",
                  description:
                    "Hyderabad's #1 premium vape shop. We stock 100% QR-verified disposable vapes, pod systems, IQOS ILUMA kits, IQOS TEREA sticks, e-liquids, nic salts and accessories with free 2-hour delivery across Hyderabad.",
                  url: "https://www.vapeshopshyderabad.com",
                  logo: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                  image:
                    "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                  telephone: "+91-9546694590",
                  hasMap: "https://maps.google.com/?q=17.4156,78.4347",
                  knowsAbout: [
                    "Disposable Vapes",
                    "Pod Systems",
                    "IQOS ILUMA",
                    "IQOS TEREA Sticks",
                    "Nicotine Salts",
                    "Replacement Coils & Pods",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91-9546694590",
                    contactType: "customer service",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi", "Telugu"],
                  },
                  priceRange: "\u20b9\u20b9",
                  currenciesAccepted: "INR",
                  paymentAccepted: "Cash, Credit Card, UPI",
                  areaServed: [
                    "Hyderabad",
                    "Banjara Hills",
                    "Jubilee Hills",
                    "Madhapur",
                    "HITEC City",
                    "Gachibowli",
                    "Kondapur",
                    "Kukatpally",
                    "Begumpet",
                    "Secunderabad",
                    "Manikonda",
                    "Tolichowki",
                    "Kokapet",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Hyderabad",
                    addressRegion: "Telangana",
                    postalCode: "500034",
                    addressCountry: "IN",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: "17.4156",
                    longitude: "78.4347",
                  },
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.9",
                    reviewCount: "20",
                    bestRating: "5",
                    worstRating: "1",
                  },
                  openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ],
                    opens: "10:00",
                    closes: "23:30",
                  },
                  sameAs: [
                    "https://www.instagram.com/vapeshopshyderabad",
                    "https://www.facebook.com/vapeshopshyderabad",
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-poppins, Poppins, sans-serif)" }}>
        <Providers>{children}</Providers>
        <Script
          src="https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js"
          data-site="vape-shop-hyd"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
