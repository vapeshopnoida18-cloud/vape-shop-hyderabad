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
      canonical: `https://www.vapeshophyderabad.com/products/${product.slug}`,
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
            image: `https://www.vapeshophyderabad.com${product.image}`,
            description: product.description,
            brand: {
              "@type": "Brand",
              name: product.brand,
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating,
              reviewCount: String(product.reviewCount),
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(product.price),
              availability: "https://schema.org/InStock",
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
