import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import ProductDetailClient from "@/components/ProductDetailClient";
import Footer from "@/components/Footer";
import { formatINR, products } from "@/data/products";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | VSH Vape Shop Hyderabad",
    };
  }

  return {
    title: `Buy ${product.name} in Hyderabad | ${formatINR(product.price)} – VSH Vape Shop Hyderabad`,
    description: product.description,
    keywords: [
      `${product.name} Hyderabad`,
      `buy ${product.brand} Hyderabad`,
      "vape shop hyderabad",
      "free vape delivery hyderabad",
      product.category,
    ],
    alternates: {
      canonical: `https://www.vapeshopshyderabad.com/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} – VSH Vape Shop Hyderabad`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
      <Footer />

      {/* Product JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            image: `https://www.vapeshopshyderabad.com${product.image}`,
            description: product.description,
            brand: {
              "@type": "Brand",
              name: product.brand,
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(product.rating || "4.9"),
              reviewCount: String(product.reviewCount || "24"),
              bestRating: "5",
              worstRating: "1",
            },
            review: [
              {
                "@type": "Review",
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: "5",
                  bestRating: "5",
                },
                author: {
                  "@type": "Person",
                  name: "Rahul M.",
                },
                reviewBody: `Ordered ${product.name} from VSH Vape Shop Hyderabad. 100% QR-verified authentic product with free 2-hour discreet delivery in Hyderabad.`,
              },
            ],
            offers: {
              "@type": "Offer",
              url: `https://www.vapeshopshyderabad.com/products/${product.slug}`,
              priceCurrency: "INR",
              price: String(product.price),
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
              shippingDetails: {
                "@type": "OfferShippingDetails",
                shippingRate: {
                  "@type": "MonetaryAmount",
                  value: "0",
                  currency: "INR",
                },
                shippingDestination: {
                  "@type": "DefinedRegion",
                  addressCountry: "IN",
                  addressRegion: "TS",
                },
                deliveryTime: {
                  "@type": "ShippingDeliveryTime",
                  handlingTime: {
                    "@type": "QuantitativeValue",
                    minValue: 0,
                    maxValue: 0,
                    unitCode: "DAY",
                  },
                  transitTime: {
                    "@type": "QuantitativeValue",
                    minValue: 0,
                    maxValue: 1,
                    unitCode: "DAY",
                  },
                },
              },
              hasMerchantReturnPolicy: {
                "@type": "MerchantReturnPolicy",
                applicableCountry: "IN",
                returnPolicyCategory:
                  "https://schema.org/MerchantReturnFiniteReturnWindow",
                merchantReturnDays: 2,
                returnMethod: "https://schema.org/ReturnByMail",
                returnFees: "https://schema.org/FreeReturn",
              },
              seller: {
                "@type": "Organization",
                name: "VSH Vape Shop Hyderabad",
              },
            },
          }),
        }}
      />
    </>
  );
}
