import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Stars } from "@/components/stars";
import { JsonLd } from "@/components/json-ld";
import { getReviews } from "@/lib/api";
import { formatDate, formatRating } from "@/lib/format";
import { SITE } from "@/lib/site";

export const revalidate = 300;

const PAGE_SIZE = 20;

export const metadata: Metadata = {
  title: "PayMe reviews from shop owners",
  description: "What shop owners say about PayMe, with the average rating and every published review.",
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams;
  const parsed = Number.parseInt(pageParam ?? "1", 10);
  const page = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 10000) : 1;

  const data = await getReviews(PAGE_SIZE, (page - 1) * PAGE_SIZE);
  const count = data?.summary.count ?? 0;
  const total = count || 1;
  const rows = [5, 4, 3, 2, 1] as const;

  return (
    <>
      {data && count > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "PayMe",
            operatingSystem: "ANDROID",
            applicationCategory: "BusinessApplication",
            url: `${SITE.url}/reviews`,
            aggregateRating: { "@type": "AggregateRating", ratingValue: data.summary.average, reviewCount: count, bestRating: 5, worstRating: 1 },
            review: data.reviews.map(r => ({
              "@type": "Review",
              author: { "@type": "Person", name: r.name },
              reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
              reviewBody: r.comment ?? undefined,
              datePublished: r.created_at,
            })),
          }}
        />
      )}

      <PageIntro eyebrow="Reviews" title="What shop owners say about PayMe">
        <p>Reviews are written inside the PayMe app by shop owners who use it. We show every published review.</p>
      </PageIntro>

      <div className="mx-auto max-w-4xl space-y-10 px-5 pb-24">
        {data && count > 0 ? (
          <>
            <section aria-labelledby="summary" className="grid gap-8 rounded-2xl border border-card-line bg-white p-6 md:grid-cols-[auto_1fr] md:p-8">
              <h2 id="summary" className="sr-only">Rating summary</h2>
              <div className="text-center md:pr-8">
                <p className="text-6xl font-extrabold text-ink">{formatRating(data.summary.average)}</p>
                <Stars value={data.summary.average} />
                <p className="mt-2 text-sm text-muted">{count} {count === 1 ? "review" : "reviews"}</p>
              </div>
              <ul className="space-y-2">
                {rows.map(stars => {
                  const n = data.summary.distribution[String(stars) as "1" | "2" | "3" | "4" | "5"] ?? 0;
                  const pct = Math.round((n / total) * 100);
                  return (
                    <li key={stars} className="flex items-center gap-3 text-sm">
                      <span className="w-14 text-ink">{stars} star{stars === 1 ? "" : "s"}</span>
                      <span className="h-3 flex-1 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                        <span className="block h-full rounded-full bg-star" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="w-20 text-right text-muted">{n} ({pct}%)</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <ul className="space-y-5">
              {data.reviews.map(r => {
                const date = formatDate(r.created_at);
                return (
                  <li key={r.id} className="rounded-2xl border border-card-line bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Stars value={r.rating} size="text-base" />
                      {date && <time dateTime={r.created_at} className="text-sm text-muted">{date}</time>}
                    </div>
                    {r.comment && <p className="mt-3 text-ink">{r.comment}</p>}
                    <p className="mt-3 text-sm font-semibold text-muted">{r.name}</p>
                  </li>
                );
              })}
            </ul>

            <nav aria-label="Review pages" className="flex items-center justify-between">
              {page > 1 ? (
                <Link href={page - 1 === 1 ? "/reviews" : `/reviews?page=${page - 1}`} className="rounded-lg border border-brand px-4 py-2 font-semibold text-brand">
                  Newer reviews
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm text-muted">Page {page}</span>
              {data.has_more ? (
                <Link href={`/reviews?page=${page + 1}`} className="rounded-lg border border-brand px-4 py-2 font-semibold text-brand">
                  Older reviews
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </>
        ) : (
          <div className="rounded-2xl border border-card-line bg-white p-8 text-center">
            <h2 className="text-xl font-bold text-ink">
              {data ? "No reviews yet" : "Reviews are not available right now"}
            </h2>
            <p className="mt-2 text-muted">
              {data ? "Shop owners will be able to share their reviews from inside the app." : "Please check back soon."}
            </p>
            <Link href="/download/payme.apk" className="mt-6 inline-block rounded-xl bg-brand px-6 py-3 font-semibold text-white">
              Download for Android
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
