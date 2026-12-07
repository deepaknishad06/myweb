import type { MetadataRoute } from "next";
import { caseStudies, journal, services } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: "https://deepaknishad.com", lastModified: new Date(), priority: 1 },
    { url: "https://deepaknishad.com/work", lastModified: new Date(), priority: 0.8 },
    { url: "https://deepaknishad.com/about", lastModified: new Date(), priority: 0.7 },
    { url: "https://deepaknishad.com/contact", lastModified: new Date(), priority: 0.7 },
    { url: "https://deepaknishad.com/blog", lastModified: new Date(), priority: 0.6 },
    { url: "https://deepaknishad.com/privacy", lastModified: new Date(), priority: 0.2 },
    { url: "https://deepaknishad.com/terms", lastModified: new Date(), priority: 0.2 },
  ];
  return [
    ...staticPages,
    ...caseStudies.map(({ slug }) => ({
      url: `https://deepaknishad.com/work/${slug}`,
      priority: 0.6,
    })),
    ...services.map(({ slug }) => ({
      url: `https://deepaknishad.com/services/${slug}`,
      priority: 0.6,
    })),
    ...journal.map(({ slug }) => ({ url: `https://deepaknishad.com/blog/${slug}`, priority: 0.5 })),
  ];
}
