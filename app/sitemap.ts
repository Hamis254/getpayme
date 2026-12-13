import type { MetadataRoute } from "next";
import { getLatestRelease } from "@/lib/api";
import { SITE } from "@/lib/site";

// Public pages only. The APK redirect and the not-found page are left out on purpose.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const release = await getLatestRelease();
  const downloadModified = release?.published_at ? new Date(release.published_at) : now;

  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/download`, lastModified: downloadModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/features`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/reviews`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/support`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
