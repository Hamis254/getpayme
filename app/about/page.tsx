import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About PayMe and ProtoPulse Technologies",
  description: "PayMe is a stock, sales and M-Pesa app built in Nairobi by ProtoPulse Technologies for shops and small businesses in Kenya.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="Built in Nairobi for the shops that keep Kenya running">
        <p>PayMe is a point-of-sale and stock app for small businesses. It is made by {SITE.company}, a technology company in {SITE.location}.</p>
      </PageIntro>

      <div className="mx-auto max-w-3xl space-y-10 px-5 pb-24 text-lg leading-relaxed text-ink">
        <section>
          <h2 className="text-2xl font-bold">Why PayMe exists</h2>
          <p className="mt-3 text-muted">
            Many shops run on a notebook, a calculator and a memory of what was sold yesterday. PayMe puts the same work on a phone:
            what you have, what you sold, who owes you and what you earned. It is designed for the way Kenyan shops actually work,
            including M-Pesa, credit for regular customers, and staff who sell under their own login.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">What we make</h2>
          <p className="mt-3 text-muted">
            PayMe is one of the products from {SITE.company}. The company also builds TatuDesk, a school management system, and works
            on electronics, prototypes and IoT systems.
          </p>
          <p className="mt-3">
            <a className="font-semibold text-brand underline underline-offset-4" href={SITE.companyUrl}>Visit ProtoPulse Technologies</a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">How we work</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-muted">
            <li>Features are built around what shop owners and attendants do every day.</li>
            <li>Your sales and stock records belong to you. Read how we handle them in the <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.</li>
            <li>Updates are published in the app, with release notes, so you always know what changed.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-card-line bg-white p-6">
          <h2 className="text-xl font-bold">Talk to us</h2>
          <p className="mt-2 text-muted">Questions, feedback or a feature you need? Reach the team on WhatsApp or by email.</p>
          <p className="mt-4 flex flex-wrap gap-4 text-base font-semibold">
            <a className="text-brand underline underline-offset-4" href={SITE.whatsapp}>WhatsApp {SITE.phone}</a>
            <a className="text-brand underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </section>
      </div>
    </>
  );
}
