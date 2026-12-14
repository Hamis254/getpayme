import { SITE } from "@/lib/site";
import type { Release, ReviewsPage } from "@/lib/api";

// One description of the app, reused on every page so Google sees a single entity.
export const APP_ID = `${SITE.url}/#app`;

export const SCREENSHOTS = [
  { file: "home-dashboard.jpg", caption: "PayMe POS Kenya home screen with stock, recent sales and quick actions" },
  { file: "checkout.jpg", caption: "Checkout screen: pick products and see the cart total" },
  { file: "payment-methods.jpg", caption: "Choose M-Pesa, cash, credit sale or hire purchase at checkout" },
  { file: "daily-sales.jpg", caption: "Daily sales summary with cash, M-Pesa, credit and real profit" },
  { file: "credit-tracking.jpg", caption: "Credit tracking with an aging report of who owes what" },
  { file: "hire-purchase.jpg", caption: "Hire purchase agreements, instalments and collection rate" },
  { file: "sales-statement.jpg", caption: "Sales statements you can download as PDF" },
  { file: "spoiled-stock.jpg", caption: "Spoiled stock report with loss value and cause" },
] as const;

export const screenshotUrls = SCREENSHOTS.map(s => `${SITE.url}/screenshots/${s.file}`);

export function appSchema(release: Release | null, reviews: ReviewsPage | null) {
  const count = reviews?.summary.count ?? 0;
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": APP_ID,
    name: SITE.appName,
    alternateName: ["PayMe", "PayMe Kenya", "PayMe by ProtoPulse"],
    image: `${SITE.url}/payme-icon.png`,
    screenshot: SCREENSHOTS.map(s => ({
      "@type": "ImageObject",
      url: `${SITE.url}/screenshots/${s.file}`,
      caption: s.caption,
    })),
    operatingSystem: "ANDROID",
    applicationCategory: "BusinessApplication",
    description: SITE.description,
    url: SITE.url,
    inLanguage: "en-KE",
    countriesSupported: "KE",
    publisher: { "@type": "Organization", name: SITE.company, url: SITE.companyUrl },
    offers: { "@type": "Offer", price: "0", priceCurrency: "KES" },
    ...(release && {
      softwareVersion: release.version_name,
      ...(release.size_bytes ? { fileSize: `${release.size_bytes}` } : {}),
      ...(release.published_at ? { datePublished: release.published_at } : {}),
      downloadUrl: `${SITE.url}/download`,
    }),
    ...(count > 0 && reviews && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: reviews.summary.average,
        reviewCount: count,
        bestRating: 5,
        worstRating: 1,
      },
      review: reviews.reviews.map(r => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.name },
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
        reviewBody: r.comment ?? undefined,
        datePublished: r.created_at,
      })),
    }),
  };
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.appName,
  alternateName: ["PayMe", "PayMe Kenya", "PayMe POS", "PayMe by ProtoPulse"],
  url: SITE.url,
  inLanguage: "en-KE",
  publisher: { "@type": "Organization", name: SITE.company, url: SITE.companyUrl },
};
