import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How the PayMe app and website collect, use and protect personal and business information.",
  alternates: { canonical: "/privacy" },
};

// DRAFT: review before relying on it.
export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy policy">
        <p>PayMe is operated by {SITE.company}. Effective 11 December 2026.</p>
      </PageIntro>
      <div className="mx-auto max-w-3xl px-5 pb-24 leading-relaxed">
        <p role="note" className="rounded-xl border border-amber/50 bg-white p-4 text-sm font-semibold text-accent">
          Draft: pending review by ProtoPulse Technologies before it is relied on.
        </p>

        <h2 className="mt-10 text-xl font-semibold">1. What we collect</h2>
        <ul className="ml-5 mt-2 list-disc space-y-2 text-muted">
          <li><strong className="text-ink">Account details:</strong> your name, phone number and email address, and the business name and details you enter.</li>
          <li><strong className="text-ink">Business records:</strong> products, stock, sales, credit and hire-purchase records, expenses, staff and branch details that you or your staff enter into PayMe.</li>
          <li><strong className="text-ink">Payment records:</strong> M-Pesa transaction details for payments made through PayMe, such as the amount, time, transaction code and the payer&apos;s name or phone number as Safaricom provides them. We never receive or store your M-Pesa PIN.</li>
          <li><strong className="text-ink">Device data:</strong> the app version and a push-notification token so we can send you notifications.</li>
          <li><strong className="text-ink">Technical logs:</strong> IP address, request times and errors, kept to keep the service secure and working.</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold">2. How we use it</h2>
        <p className="mt-2 text-muted">We use this information to run PayMe: to keep your records, send M-Pesa payment requests, show reports, send notifications, prevent fraud and fix problems. We do not sell your personal data.</p>

        <h2 className="mt-8 text-xl font-semibold">3. Who we share it with</h2>
        <ul className="ml-5 mt-2 list-disc space-y-2 text-muted">
          <li><strong className="text-ink">Safaricom (M-Pesa)</strong>, to process payments you start.</li>
          <li><strong className="text-ink">Our hosting and database providers</strong>, which store the data on our behalf.</li>
          <li><strong className="text-ink">Firebase Cloud Messaging (Google)</strong>, to deliver push notifications.</li>
          <li>Authorities, where the law requires it.</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold">4. Keeping your data</h2>
        <p className="mt-2 text-muted">We keep account and business records for as long as your account is active and for a reasonable period afterwards, so you can still get your records and so we can meet tax and legal duties. You can ask us to delete your account; some records may be kept where the law requires it.</p>

        <h2 className="mt-8 text-xl font-semibold">5. Your rights</h2>
        <p className="mt-2 text-muted">Under the Kenya Data Protection Act, 2019 you can ask to see, correct or delete your personal data, object to some uses, and complain to the Office of the Data Protection Commissioner. Send requests to the contact address below.</p>

        <h2 className="mt-8 text-xl font-semibold">6. Security</h2>
        <p className="mt-2 text-muted">Data is sent over HTTPS, passwords are stored in hashed form, and access to business data is limited to the owner and the staff roles you assign.</p>

        <h2 className="mt-8 text-xl font-semibold">7. Children</h2>
        <p className="mt-2 text-muted">PayMe is a business tool and is not meant for children under 18.</p>

        <h2 className="mt-8 text-xl font-semibold">8. Changes</h2>
        <p className="mt-2 text-muted">If we change this policy we will post the new version on this page and update the effective date.</p>

        <p className="mt-10 text-sm text-muted">Questions about this policy: <a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </div>
    </>
  );
}
