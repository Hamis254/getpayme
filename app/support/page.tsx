import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "PayMe support: contact ProtoPulse Technologies",
  description: "Get help with PayMe. Contact the ProtoPulse Technologies team by WhatsApp, phone or email.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="We are here to help">
        <p>Stuck on a sale, a payment or the install? Reach the team on WhatsApp, by phone or by email.</p>
      </PageIntro>

      <div className="mx-auto grid max-w-4xl gap-5 px-5 pb-16 md:grid-cols-3">
        <a href={SITE.whatsapp} className="rounded-2xl border border-card-line bg-white p-6 hover:border-brand">
          <h2 className="font-bold text-ink">WhatsApp</h2>
          <p className="mt-2 text-sm text-muted">Fastest for quick questions. Send a message with a screenshot if you can.</p>
          <p className="mt-3 font-semibold text-brand">Open WhatsApp chat</p>
        </a>
        <a href={`tel:+254746478955`} className="rounded-2xl border border-card-line bg-white p-6 hover:border-brand">
          <h2 className="font-bold text-ink">Phone</h2>
          <p className="mt-2 text-sm text-muted">Call the support line.</p>
          <p className="mt-3 font-semibold text-brand">{SITE.phone}</p>
        </a>
        <a href={`mailto:${SITE.email}`} className="rounded-2xl border border-card-line bg-white p-6 hover:border-brand">
          <h2 className="font-bold text-ink">Email</h2>
          <p className="mt-2 text-sm text-muted">Good for longer questions, invoices and account requests.</p>
          <p className="mt-3 break-all font-semibold text-brand">{SITE.email}</p>
        </a>
      </div>

      <section className="mx-auto max-w-3xl px-5 pb-24">
        <h2 className="text-2xl font-bold text-ink">Help us help you faster</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-muted">
          <li>Your business name and the phone number on your PayMe account.</li>
          <li>The app version, shown in the app under About.</li>
          <li>What you were doing, and the exact message on the screen.</li>
        </ul>
        <p className="mt-6 text-muted">
          Many answers are already in the <Link href="/faq" className="underline underline-offset-4">FAQ</Link>.
        </p>
      </section>
    </>
  );
}
