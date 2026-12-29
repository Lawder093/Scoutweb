import type { MetadataRoute } from "next";
import { cdes } from "@/content/cdes";
import { storeProducts } from "@/content/store/products";
import { getBlogPosts, getLibraryResources } from "@/lib/content/services";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, resources] = await Promise.all([getBlogPosts(1000), getLibraryResources(1000)]);
  const now = new Date();

  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/curriculum-institucional"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/transparencia"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/proyectos"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/coro"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/cde"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...Object.keys(cdes).map((slug) => ({ url: absoluteUrl(`/cde/${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...Object.values(cdes).flatMap((cde) => cde.communities.map((community) => ({
      url: absoluteUrl(`/cde/${cde.slug}/comunidades/${community.id}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))),
    { url: absoluteUrl("/biblioteca"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...resources.map((resource) => ({ url: absoluteUrl(`/biblioteca/${resource.slug}`), lastModified: resource.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: absoluteUrl("/blog"), lastModified: now, changeFrequency: "daily", priority: 0.8 },
    ...posts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: absoluteUrl("/tienda"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...storeProducts.map((product) => ({ url: absoluteUrl(`/tienda/${product.id}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: absoluteUrl("/contacto"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/donacion"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/sumate"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/curriculum-institucional"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/legal/donataria-donaciones"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/legal/politica-de-privacidad"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];
}
