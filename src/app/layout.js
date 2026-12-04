import "./globals.css";
import Providers from "@/components/Providers";
// Font loaded via globals.css @import for sandbox compatibility

export const metadata = {
  metadataBase: new URL("https://www.vapeshopshyderabad.com"),
  title: "Vape Shop Hyderabad | Best Vape Shop – VSH Premium Vapes, Pods & E-Liquids",
  description:
    "Vape Shop Hyderabad (VSH) is Hyderabad's #1 online vape shop. Buy 100% QR-verified disposable vapes, pod systems, IQOS ILUMA, e-liquids & nic salts with free 2-hour delivery across Hyderabad.",
  keywords: [
    "vape shop",
    "vape shop hyderabad",
    "best vape shop",
    "vape shop near me",
    "best vape shop in hyderabad",
    "vapes in hyderabad",
    "buy vapes hyderabad",
    "vape delivery hyderabad",
    "same day vape delivery hyderabad",
    "online vape store hyderabad",
    "disposable vapes hyderabad",
    "pod system hyderabad",
    "e-liquid hyderabad",
    "nic salt hyderabad",
    "vape store hyderabad",
    "vaping hyderabad",
    "VSH vape shop",
    "elfbar hyderabad",
    "elfbar ice king 40k hyderabad",
    "iget vape hyderabad",
    "iget move b50000 hyderabad",
    "iqos iluma hyderabad",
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
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopshyderabad.com",
    siteName: "VSH Vape Shop Hyderabad",
    title: "Vape Shop Hyderabad | Best Vape Shop – VSH Premium Vapes, Pods & E-Liquids",
    description:
      "Vape Shop Hyderabad (VSH) – Shop premium disposable vapes, pod systems, IQOS ILUMA & e-liquids in Hyderabad with free 2-hour delivery.",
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
    title: "Vape Shop Hyderabad | Best Vape Shop – VSH Premium Vapes, Pods & E-Liquids",
    description:
      "Vape Shop Hyderabad (VSH) – Shop premium disposable vapes, pod systems, IQOS ILUMA & e-liquids in Hyderabad with free 2-hour delivery.",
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
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Vape Shop Hyderabad – VSH",
                alternateName: ["VSH Vape Shop Hyderabad", "Vape Shops Hyderabad"],
                url: "https://www.vapeshopshyderabad.com",
              },
              {
                "@context": "https://schema.org",
                "@type": "Store",
                name: "VSH Vape Shop Hyderabad",
                alternateName: "Vape Shop Hyderabad",
                description:
                  "Hyderabad's #1 premium vape shop. We stock 100% QR-verified disposable vapes, pod systems, IQOS ILUMA kits, e-liquids, nic salts and accessories with free 2-hour delivery across Hyderabad.",
                url: "https://www.vapeshopshyderabad.com",
                logo: "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                image:
                  "https://www.vapeshopshyderabad.com/VSH%20Vape%20Shop%20Hyderabad%20Logo.png",
                telephone: "+91-9251097294",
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
                  postalCode: "500000",
                  addressCountry: "IN",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: "17.3850",
                  longitude: "78.4867",
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.9",
                  reviewCount: "20",
                  bestRating: "5",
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
                  closes: "22:00",
                },
                sameAs: [
                  "https://www.instagram.com/vapeshopshyderabad",
                  "https://www.facebook.com/vapeshopshyderabad",
                ],
              },
            ]),
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-poppins, Poppins, sans-serif)" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
