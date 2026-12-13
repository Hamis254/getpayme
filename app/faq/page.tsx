import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "PayMe FAQ: install, updates, M-Pesa, offline and tokens",
  description: "Answers about installing the PayMe Android app, updates, M-Pesa payments, working offline, tokens and reviews.",
  alternates: { canonical: "/faq" },
};

const QA: { group: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    group: "Installing",
    items: [
      {
        q: "Which phones does PayMe work on?",
        a: <>PayMe for Android needs {SITE.minAndroid}. PayMe for iPhone is not available yet.</>,
      },
      {
        q: "Why does Chrome say the file can harm my device?",
        a: <>Android shows that warning for any app installed outside the Play Store. Choose Download anyway, then follow the <Link className="underline underline-offset-4" href="/download">install steps</Link>.</>,
      },
      {
        q: "Where do I get the newest version?",
        a: <>The <Link className="underline underline-offset-4" href="/download/payme.apk">download link</Link> always points at the newest release. The <Link className="underline underline-offset-4" href="/download">download page</Link> shows the version, size and what is new.</>,
      },
    ],
  },
  {
    group: "Updates",
    items: [
      {
        q: "How do I update PayMe?",
        a: <>PayMe checks for new versions and tells you inside the app. You can install the update from there, with the release notes shown first.</>,
      },
      {
        q: "Do I have to update?",
        a: <>Usually not, but if a version is no longer supported, the app asks you to update before you continue.</>,
      },
    ],
  },
  {
    group: "Payments",
    items: [
      {
        q: "How do M-Pesa payments work?",
        a: <>You can use automatic M-Pesa payment prompts, once you go live with Safaricom and add your passkey in PayMe. Or the customer pays to your till or paybill, and you confirm the payment in PayMe. You can also paste an M-Pesa message to check it against the sale.</>,
      },
      {
        q: "What are tokens?",
        a: <>Some features use tokens that you buy inside the app. Token prices are shown in the Wallet before you buy. Tokens are added to your account once the payment is confirmed.</>,
      },
    ],
  },
  {
    group: "Working offline",
    items: [
      {
        q: "Does PayMe work without internet?",
        a: <>Some actions, such as restocking, are saved on the phone when there is no signal. They sync automatically when you are back online. Sign-in and some live features still need a connection.</>,
      },
    ],
  },
  {
    group: "Reviews",
    items: [
      {
        q: "Who can leave a review?",
        a: <>Business owners who have had their PayMe account for at least 3 days. Staff accounts cannot leave reviews. You can edit your review at any time from the app.</>,
      },
    ],
  },
  {
    group: "Your data",
    items: [
      {
        q: "What information does PayMe keep?",
        a: <>Your account details, the business records you enter, and the payment records for M-Pesa payments you make through PayMe. Read the full <Link className="underline underline-offset-4" href="/privacy">privacy policy</Link>.</>,
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="FAQ" title="Frequently asked questions">
        <p>Answers about installing, updates, payments and your data. Still stuck? <Link className="underline underline-offset-4" href="/support">Contact support</Link>.</p>
      </PageIntro>
      <div className="mx-auto max-w-3xl space-y-10 px-5 pb-24">
        {QA.map(section => (
          <section key={section.group}>
            <h2 className="text-2xl font-bold text-ink">{section.group}</h2>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-card-line bg-white">
              {section.items.map(item => (
                <details key={item.q} className="group p-5">
                  <summary className="cursor-pointer font-semibold text-ink">{item.q}</summary>
                  <div className="mt-3 text-muted">{item.a}</div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
