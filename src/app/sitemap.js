import { products } from "@/data/products";
import { hyderabadLocations } from "@/data/locations";
import { blogPosts } from "@/data/blogs";

const BASE_URL = "https://www.vapeshopshyderabad.com";

const LAST_MOD = new Date("2026-12-07");

export default function sitemap() {
  const homeRoute = [
    {
      url: BASE_URL,
      lastModified: LAST_MOD,
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const blogRoutes = [
    {
      url: `${BASE_URL}/blog`,
      lastModified: LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.isoDate),
      changeFrequency: "monthly",
      priority: 0.65,
    })),
  ];

  const locationRoutes = [
    {
      url: `${BASE_URL}/locations`,
      lastModified: LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...hyderabadLocations.map((loc) => ({
      url: `${BASE_URL}/locations/${loc.slug}`,
      lastModified: LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.55,
    })),
  ];

  const utilityRoutes = [
    {
      url: `${BASE_URL}/sitemap`,
      lastModified: LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  return [
    ...homeRoute,
    ...productRoutes,
    ...blogRoutes,
    ...locationRoutes,
    ...utilityRoutes,
  ];
}
