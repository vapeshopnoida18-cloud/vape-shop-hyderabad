import "./globals.css";
import Providers from "@/components/Providers";
// Font loaded via globals.css @import for sandbox compatibility

export const metadata = {
  metadataBase: new URL("https://www.vapeshopshyderabad.com"),
  title: "Vape Shop Hyderabad | VSH \u2013 Premium Vapes, Pods & E-Liquids",
  description:
    "VSH is Hyderabad's #1 vape shop. Shop premium disposable vapes, pod systems, e-liquids, nic salts & accessories. Same-day delivery across Hyderabad. Buy vapes online at the best price.",
  keywords: [
    "vape shop hyderabad",
    "vapes in hyderabad",
    "buy vapes hyderabad",
    "disposable vapes hyderabad",
    "pod system hyderabad",
    "e-liquid hyderabad",
    "nic salt hyderabad",
    "vape store hyderabad",
    "vaping hyderabad",
    "VSH vape shop",
    "elfbar hyderabad",
    "iget vape hyderabad",
    "caliburn hyderabad",
    "nasty juice hyderabad",
  ],
  authors: [{ name: "VSH Vape Shop Hyderabad" }],
  creator: "VSH Vape Shop Hyderabad",
  publisher: "VSH Vape Shop Hyderabad",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com",
    siteName: "VSH Vape Shop Hyderabad",
    title: "Vape Shop Hyderabad | VSH \u2013 Premium Vapes, Pods & E-Liquids",
    description:
      "Shop premium disposable vapes, pod systems, e-liquids & accessories in Hyderabad. Same-day delivery. Hyderabad's #1 vape shop.",
    images: [
      {
        url: "/VSH Vape Shop Hyderabad Logo.png",
        width: 1200,
        height: 630,
        alt: "VSH Vape Shop Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Hyderabad | VSH \u2013 Premium Vapes, Pods & E-Liquids",
    description:
      "Shop premium disposable vapes, pod systems, e-liquids & accessories in Hyderabad. Same-day delivery.",
    images: ["/VSH Vape Shop Hyderabad Logo.png"],
  },
  alternates: {
    canonical: "https://www.vapeshopshyderabad.com",
  },
  verification: {
    google: "",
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
              "@type": "Store",
              name: "VSH Vape Shop Hyderabad",
              description:
                "Hyderabad's #1 premium vape shop. We stock disposable vapes, pod systems, e-liquids, nic salts and accessories.",
              url: "https://www.vapeshopshyderabad.com",
              logo: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
              image: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
              telephone: "+91-9251097294",
              priceRange: "\u20b9\u20b9",
              currenciesAccepted: "INR",
              paymentAccepted: "Cash, Credit Card, UPI",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500000",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "17.3850",
                longitude: "78.4867",
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
                ],
                opens: "10:00",
                closes: "22:00",
              },
              sameAs: [
                "https://www.instagram.com/vapeshophyderabad",
                "https://www.facebook.com/vapeshophyderabad",
              ],
            }),
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-poppins, Poppins, sans-serif)" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
