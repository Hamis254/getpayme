import Link from "next/link";
import { PhoneMockup } from "@/components/phone-mockup";
import { Stars } from "@/components/stars";
import { JsonLd } from "@/components/json-ld";
import { getLatestRelease, getReviews } from "@/lib/api";
import { formatDate, formatMegabytes } from "@/lib/format";
import { SITE } from "@/lib/site";

export const revalidate = 300;

const FEATURES = [
  { title: "Sales in seconds", text: "Record cash, M-Pesa, credit and hire-purchase sales from one checkout screen." },
  { title: "Stock that stays right", text: "Track every batch, deduct stock first-in, first-out, and see what is running low." },
  { title: "Restock with suppliers", text: "Build a restock list per supplier and send it on WhatsApp in one tap." },
  { title: "Credit and hire purchase", text: "Keep a clear record of who owes what, and log every repayment and instalment." },
  { title: "Expenses and statements", text: "Log expenses so profit is accurate, then download statements with a verification code." },
  { title: "Staff and branches", text: "Give attendants their own logins, run several branches, and set targets for each." },
];

const STEPS = [
  { title: "Create your business", text: "Sign up, verify your email, then set up your business details." },
  { title: "Add products and staff", text: "Add your products and stock, then invite the attendants who will sell with you." },
  { title: "Sell and track", text: "Record sales, take M-Pesa payments and watch your daily totals, reports and profit." },
];

export default async function HomePage() {
  const [release, reviews] = await Promise.all([getLatestRelease(), getReviews(3, 0)]);
  const size = formatMegabytes(release?.size_bytes);
  const released = formatDate(release?.published_at);
  const count = reviews?.summary.count ?? 0;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: "PayMe",
          operatingSystem: "ANDROID",
          applicationCategory: "BusinessApplication",
          description: SITE.description,
          url: SITE.url,
          publisher: { "@type": "Organization", name: SITE.company, url: SITE.companyUrl },
          ...(release
            ? {
                softwareVersion: release.version_name,
                ...(release.size_bytes ? { fileSize: `${release.size_bytes}` } : {}),
                ...(release.published_at ? { datePublished: release.published_at } : {}),
                downloadUrl: `${SITE.url}/download/payme.apk`,
              }
            : {}),
          offers: { "@type": "Offer", price: "0", priceCurrency: "KES" },
          ...(count > 0 && reviews
            ? {
                aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.summary.average, reviewCount: count, bestRating: 5, worstRating: 1 },
                review: reviews.reviews.map(r => ({
                  "@type": "Review",
                  author: { "@type": "Person", name: r.name },
                  reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
                  reviewBody: r.comment ?? undefined,
                  datePublished: r.created_at,
                })),
              }
            : {}),
        }}
      />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:grid-cols-2 md:pt-20">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Made in Nairobi for Kenyan shops</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink md:text-5xl">Sell smarter. Track every shilling.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            PayMe helps small shops and businesses keep stock, record sales and take M-Pesa payments in one simple app.
            See what you have, what you sold and what you earned, from any phone.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/download/payme.apk" className="rounded-xl bg-brand px-7 py-4 text-center text-lg font-semibold text-white shadow-md hover:bg-brand-light">
              Download for Android
            </Link>
            <Link href="/download" className="rounded-xl border border-brand px-7 py-4 text-center text-lg font-semibold text-brand hover:bg-white">
              See install steps
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">
            {release
              ? `Version ${release.version_name}${size ? ` · ${size}` : ""}${released ? ` · released ${released}` : ""} · Free · ${SITE.minAndroid}`
              : `Free · ${SITE.minAndroid}`}
          </p>
        </div>
        <div className="reveal">
          <PhoneMockup />
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Highlights" className="border-y border-line bg-white">
        <ul className="mx-auto grid max-w-6xl gap-4 px-5 py-6 text-sm font-medium text-ink sm:grid-cols-3">
          <li>Some actions save offline and sync when you are back online</li>
          <li>M-Pesa payments with automatic or manual confirmation</li>
          <li>Built in {SITE.location} by {SITE.company}</li>
        </ul>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold text-ink">Everything your shop runs on</h2>
        <p className="mt-3 max-w-2xl text-muted">From the first sale to the end-of-month report, PayMe keeps the numbers in one place.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FEATURES.map(f => (
            <article key={f.title} className="rounded-2xl border border-card-line bg-white p-6">
              <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8">
          <Link href="/features" className="font-semibold text-brand underline underline-offset-4">See every feature in detail</Link>
        </p>
      </section>

      {/* How it works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-ink">Start in three steps</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-card-line p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Offline and M-Pesa */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2">
        <div className="rounded-2xl bg-brand p-8 text-white">
          <h2 className="text-2xl font-bold">Works when the network does not</h2>
          <p className="mt-3 opacity-90">
            Some actions, such as restocking, are saved on the phone when there is no signal and sync when you are back online.
            Your shop does not stop because the data bundle ran out.
          </p>
        </div>
        <div className="rounded-2xl border border-card-line bg-white p-8">
          <h2 className="text-2xl font-bold text-ink">M-Pesa, your way</h2>
          <p className="mt-3 text-muted">
            Use automatic M-Pesa payment prompts, or let the customer pay and confirm it yourself in PayMe.
            You can also paste an M-Pesa message to check it against the sale before you confirm.
          </p>
        </div>
      </section>

      {/* Staff and branches */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-ink">Run one shop or many</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Add attendants with their own logins so each person sells under their own name. Add branches under one business,
            and see sales and performance for each attendant and branch.
          </p>
        </div>
      </section>

      {/* Reviews preview */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-ink">What shop owners say</h2>
            {count > 0 && reviews ? (
              <p className="mt-3 flex flex-wrap items-center gap-3 text-muted">
                <Stars value={reviews.summary.average} />
                <span>{reviews.summary.average.toFixed(1)} out of 5 from {count} {count === 1 ? "review" : "reviews"}</span>
              </p>
            ) : (
              <p className="mt-3 text-muted">Reviews from shop owners will appear here.</p>
            )}
          </div>
          <Link href="/reviews" className="font-semibold text-brand underline underline-offset-4">All reviews</Link>
        </div>
        {reviews && reviews.reviews.length > 0 && (
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.reviews.map(r => (
              <li key={r.id} className="rounded-2xl border border-card-line bg-white p-6">
                <Stars value={r.rating} size="text-base" />
                {r.comment && <p className="mt-3 text-ink">“{r.comment}”</p>}
                <p className="mt-3 text-sm font-semibold text-muted">{r.name}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Second CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl bg-brand px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to see your shop clearly?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">Download PayMe for Android and set up your business in a few minutes.</p>
          <Link href="/download/payme.apk" className="mt-7 inline-block rounded-xl bg-white px-7 py-4 text-lg font-semibold text-brand">
            Download for Android
          </Link>
        </div>
      </section>

      {/* Short FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-24">
        <h2 className="text-3xl font-bold text-ink">Quick questions</h2>
        <div className="mt-8 divide-y divide-line rounded-2xl border border-card-line bg-white">
          <details className="group p-5">
            <summary className="cursor-pointer font-semibold text-ink">Is PayMe free?</summary>
            <p className="mt-3 text-muted">
              The app is free to download. Some features use tokens that you buy inside the app, and their prices are shown in the Wallet before you buy.
            </p>
          </details>
          <details className="group p-5">
            <summary className="cursor-pointer font-semibold text-ink">Why does my phone warn me about the download?</summary>
            <p className="mt-3 text-muted">
              Android shows that warning for any app installed outside the Play Store. The install guide shows exactly what to tap.
            </p>
          </details>
          <details className="group p-5">
            <summary className="cursor-pointer font-semibold text-ink">Will I get updates?</summary>
            <p className="mt-3 text-muted">Yes. When a new version is out, PayMe tells you inside the app and you can install it from there.</p>
          </details>
        </div>
        <p className="mt-6 text-sm text-muted">
          More answers in the <Link href="/faq" className="underline underline-offset-4">FAQ</Link>.
        </p>
      </section>
    </>
  );
}
