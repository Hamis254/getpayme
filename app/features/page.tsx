import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "PayMe features: sales, stock, M-Pesa, credit and reports",
  description:
    "Everything PayMe does for a Kenyan shop: checkout, stock batches with FIFO, restocking with suppliers, M-Pesa payments, credit and hire purchase, expenses, statements, staff and branches.",
  alternates: { canonical: "/features" },
};

type Feature = { title: string; summary: string; points: string[] };

const FEATURES: Feature[] = [
  {
    title: "Sales and checkout",
    summary: "One checkout for every kind of sale, so your totals always add up.",
    points: [
      "Take cash, M-Pesa, credit and hire-purchase sales from the same screen.",
      "Every sale is recorded once, so daily totals and reports match the till.",
    ],
  },
  {
    title: "Stock you can trust",
    summary: "Know what is on the shelf and what each sale really cost you.",
    points: [
      "Each restock is kept as a batch. Sales use the oldest batch first (first in, first out), so cost and profit match what you bought.",
      "See low-stock items and find duplicate products before they split your count.",
    ],
  },
  {
    title: "Restocking and suppliers",
    summary: "Turn a low-stock list into an order in a few taps.",
    points: [
      "Keep a supplier list and build a restock list for each one.",
      "Send the list to a supplier on WhatsApp. Update prices as you restock.",
      "A restock saved without signal is kept on the phone and syncs when you are back online.",
    ],
  },
  {
    title: "M-Pesa payments",
    summary: "Take M-Pesa your way, with or without automatic prompts.",
    points: [
      "Automatic M-Pesa payment prompts, once you go live with Safaricom and add your passkey in PayMe.",
      "Or let the customer pay to your till or paybill and confirm it yourself in PayMe.",
      "Paste an M-Pesa message to check it against the sale before you confirm.",
    ],
  },
  {
    title: "Credit and hire purchase",
    summary: "Know who owes you, how much, and what came in this week.",
    points: [
      "Open credit accounts for regular customers and record each repayment.",
      "Track hire-purchase sales and receive instalments against them.",
    ],
  },
  {
    title: "Expenses and profit",
    summary: "Costs in the same place as your sales, so profit is real.",
    points: [
      "Record rent, transport, utilities and other costs by date and payment method (cash, M-Pesa, bank transfer or cheque).",
      "See monthly expense trends next to your sales.",
    ],
  },
  {
    title: "Spoiled and damaged stock",
    summary: "Write off what cannot be sold, and keep the count honest.",
    points: ["Record spoiled stock so it comes off your count and your profit figures stay accurate."],
  },
  {
    title: "Statements you can verify",
    summary: "Share a statement that anyone can check.",
    points: [
      "Download and share statements from the Records page.",
      "Each statement carries a verification code, so the person you send it to can confirm it has not been changed.",
    ],
  },
  {
    title: "Staff and branches",
    summary: "Let your team sell, and see who sold what.",
    points: [
      "Add attendants with their own logins, so every sale is tied to the person who made it.",
      "Run several branches under one business. Branches can be set up and approved in the app.",
    ],
  },
  {
    title: "Targets and performance",
    summary: "See who is on track and where the business is growing.",
    points: [
      "Set sales targets for attendants and branches, then track progress against them.",
      "See revenue trends, payment mix and performance charts.",
    ],
  },
  {
    title: "Works offline",
    summary: "Keep going when the network drops.",
    points: [
      "Some actions, such as restocking, are saved on the phone when there is no signal.",
      "They sync automatically when you are back online.",
    ],
  },
  {
    title: "Notifications and updates",
    summary: "Know what needs your attention, and stay current.",
    points: [
      "Receive notifications inside the app about your business.",
      "When a new version is released, PayMe lets you install it from inside the app.",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "PayMe", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Features", item: `${SITE.url}/features` },
          ],
        }}
      />
      <PageIntro eyebrow="Features" title="Everything your shop needs, in one app">
        <p>PayMe covers the daily work of a shop, from the first sale to the end-of-month figures. Here is what it does.</p>
      </PageIntro>

      <div className="mx-auto max-w-4xl space-y-6 px-5 pb-16">
        {FEATURES.map(f => (
          <article key={f.title} className="rounded-2xl border border-card-line bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold text-ink">{f.title}</h2>
            <p className="mt-2 text-muted">{f.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-ink">
              {f.points.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="mx-auto max-w-4xl px-5 pb-24 text-center">
        <Link href="/download/payme.apk" className="inline-block rounded-xl bg-brand px-8 py-4 text-lg font-semibold text-white hover:bg-brand-light">
          Download for Android
        </Link>
        <p className="mt-4 text-sm text-muted">
          Questions? <Link href="/faq" className="underline underline-offset-4">Read the FAQ</Link>.
        </p>
      </section>
    </>
  );
}
