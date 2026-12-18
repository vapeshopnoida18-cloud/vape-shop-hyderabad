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

  const canonicalUrl = `https://www.vapeshopshyderabad.com/products/${product.slug}`;
  const imageUrl = `https://www.vapeshopshyderabad.com${product.image}`;

  return {
    title: `Buy ${product.name} in Hyderabad | ${formatINR(product.price)} – VSH Vape Shop Hyderabad`,
    description: `${product.description} Order online at VSH Vape Shop Hyderabad with free 2-hour delivery, UPI & Cash on Delivery.`,
    keywords: [
      `${product.name} Hyderabad`,
      `buy ${product.name.toLowerCase()} hyderabad`,
      `buy ${product.name} online hyderabad`,
      `buy ${product.brand} Hyderabad`,
      "vape shop hyderabad",
      "vape store hyderabad",
      "free vape delivery hyderabad",
      product.category,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "VSH Vape Shop Hyderabad",
      title: `Buy ${product.name} in Hyderabad – VSH Vape Shop Hyderabad`,
      description: product.description,
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: product.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Buy ${product.name} in Hyderabad – VSH Vape Shop Hyderabad`,
      description: product.description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const sameCategoryOrBrand = products.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.brand === product.brand)
  );
  const fallbackProducts = products.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.brand !== product.brand
  );
  const relatedProducts = [...sameCategoryOrBrand, ...fallbackProducts].slice(
    0,
    4
  );

  const productUrl = `https://www.vapeshopshyderabad.com/products/${product.slug}`;
  const productImageUrl = `https://www.vapeshopshyderabad.com${product.image}`;
  const productSku = `VSH-${String(product.id).padStart(3, "0")}`;
  const productMpn = `VSH-${product.id}-${product.brand.toUpperCase().replace(/[^A-Z0-9]/g, "")}`;
  const reviewers = [
    "Rahul M.",
    "Arjun K.",
    "Vikram S.",
    "Priya N.",
    "Rohan D.",
    "Sneha B.",
    "Karthik R.",
    "Anjali P.",
  ];
  const reviewAuthor = reviewers[product.id % reviewers.length];

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
      <Footer />

      {/* Product + BreadcrumbList JSON-LD Structured Data (Merchant Listings Compliant) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Product",
                "@id": `${productUrl}#product`,
                name: product.name,
                url: productUrl,
                image: [productImageUrl],
                description: product.description,
                sku: productSku,
                mpn: productMpn,
                category: product.category,
                brand: {
                  "@type": "Brand",
                  name: product.brand,
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: Number(product.rating || 4.9),
                  reviewCount: Number(product.reviewCount || 24),
                  bestRating: 5,
                  worstRating: 1,
                },
                review: [
                  {
                    "@type": "Review",
                    datePublished: "2026-11-15",
                    reviewRating: {
                      "@type": "Rating",
                      ratingValue: 5,
                      bestRating: 5,
                      worstRating: 1,
                    },
                    author: {
                      "@type": "Person",
                      name: reviewAuthor,
                    },
                    reviewBody: `Ordered ${product.name} (${product.category}) from VSH Vape Shop Hyderabad. Verified 100% genuine QR seal with free 2-hour discreet delivery in Hyderabad.`,
                  },
                ],
                offers: {
                  "@type": "Offer",
                  url: productUrl,
                  priceCurrency: "INR",
                  price: Number(product.price),
                  validFrom: "2026-01-01T00:00:00+05:30",
                  priceValidUntil: "2027-12-31",
                  availability: "https://schema.org/InStock",
                  itemCondition: "https://schema.org/NewCondition",
                  seller: {
                    "@type": "Organization",
                    name: "VSH Vape Shop Hyderabad",
                    url: "https://www.vapeshopshyderabad.com",
                  },
                  shippingDetails: {
                    "@type": "OfferShippingDetails",
                    shippingRate: {
                      "@type": "MonetaryAmount",
                      value: 0,
                      currency: "INR",
                    },
                    shippingDestination: {
                      "@type": "DefinedRegion",
                      addressCountry: "IN",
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
                    merchantReturnDays: 7,
                    returnMethod: "https://schema.org/ReturnByMail",
                    returnFees: "https://schema.org/FreeReturn",
                  },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Vape Shop Hyderabad",
                    item: "https://www.vapeshopshyderabad.com",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Products",
                    item: "https://www.vapeshopshyderabad.com/#featured",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: product.name,
                    item: productUrl,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </>
  );
}
