import { products } from "@/data/products";
import { hyderabadLocations } from "@/data/locations";
import { blogPosts } from "@/data/blogs";

const BASE_URL = "https://www.vapeshopshyderabad.com";

export default function sitemap() {
  const staticRoutes = [
    {
      url: BASE_URL,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/locations`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/sitemap`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: new Date("2026-11-26"),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const locationRoutes = hyderabadLocations.map((loc) => ({
    url: `${BASE_URL}/locations/${loc.slug}`,
    lastModified: new Date("2026-11-26"),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.isoDate),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...locationRoutes, ...blogRoutes];
}
