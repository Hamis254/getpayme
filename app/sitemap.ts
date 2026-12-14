import type { MetadataRoute } from "next";
import { getLatestRelease, getReviews } from "@/lib/api";
import { SITE } from "@/lib/site";
import { screenshotUrls } from "@/lib/schema";

// Public pages only. The APK redirect and the not-found page are left out on purpose.
// Dates are real: static pages use the date they were last edited, so Google can trust lastModified.
const STATIC_PAGES_EDITED = new Date("2026-12-14");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [release, reviews] = await Promise.all([getLatestRelease(), getReviews(1, 0)]);
  const releaseDate = release?.published_at ? new Date(release.published_at) : STATIC_PAGES_EDITED;
  const reviewDate = reviews?.reviews[0]?.created_at ? new Date(reviews.reviews[0].created_at) : STATIC_PAGES_EDITED;
  const newest = new Date(Math.max(releaseDate.getTime(), reviewDate.getTime(), STATIC_PAGES_EDITED.getTime()));

  return [
    { url: `${SITE.url}/`, lastModified: newest, images: screenshotUrls.slice(0, 5) },
    { url: `${SITE.url}/download`, lastModified: releaseDate },
    { url: `${SITE.url}/features`, lastModified: STATIC_PAGES_EDITED, images: screenshotUrls.slice(3) },
    { url: `${SITE.url}/reviews`, lastModified: reviewDate },
    { url: `${SITE.url}/faq`, lastModified: STATIC_PAGES_EDITED },
    { url: `${SITE.url}/about`, lastModified: STATIC_PAGES_EDITED },
    { url: `${SITE.url}/support`, lastModified: STATIC_PAGES_EDITED },
    { url: `${SITE.url}/privacy`, lastModified: STATIC_PAGES_EDITED },
    { url: `${SITE.url}/terms`, lastModified: STATIC_PAGES_EDITED },
  ];
}
