import type { Metadata } from "next";
import Link from "next/link";
import { InAppBrowserNotice } from "@/components/in-app-browser-notice";
import { JsonLd } from "@/components/json-ld";
import { getLatestRelease } from "@/lib/api";
import { formatDate, formatMegabytes } from "@/lib/format";
import { SITE } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Download PayMe APK for Android",
  description:
    "Download the PayMe Android app (APK) for stock, sales and M-Pesa. See the latest version, what is new, and how to install it safely.",
  alternates: { canonical: "/download" },
};

const STEPS = [
  {
    title: "Tap Download for Android",
    text: "The file downloads to your phone. You can see its progress in the notification bar.",
  },
  {
    title: "Allow the download if Chrome warns you",
    text: "Chrome may say “This type of file can harm your device”. PayMe is published by ProtoPulse Technologies. Tap Download anyway. The wording differs between phones and Chrome versions.",
  },
  {
    title: "Open the file and allow installs",
    text: "Tap the downloaded file. If Android asks, choose Settings, turn on “Allow from this source” for Chrome (or your browser), then go back and tap Install.",
  },
  {
    title: "If Play Protect appears",
    text: "Google Play Protect may show a message about an unrecognised app. Tap More details, then Install anyway if you trust the source. Only download PayMe from this page.",
  },
];

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const size = formatMegabytes(release?.size_bytes);
  const released = formatDate(release?.published_at);
  const notes = release?.release_notes?.split(/\r?\n/).map(l => l.trim()).filter(Boolean) ?? [];

  return (
    <>
      {release && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "PayMe",
            operatingSystem: "ANDROID",
            applicationCategory: "BusinessApplication",
            softwareVersion: release.version_name,
            ...(release.size_bytes ? { fileSize: `${release.size_bytes}` } : {}),
            ...(release.published_at ? { datePublished: release.published_at } : {}),
            downloadUrl: `${SITE.url}/download/payme.apk`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "KES" },
            publisher: { "@type": "Organization", name: SITE.company, url: SITE.companyUrl },
          }}
        />
      )}

      <section className="mx-auto max-w-4xl px-5 pb-10 pt-14">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Android</p>
        <h1 className="mt-3 text-4xl font-extrabold text-ink">Download PayMe</h1>
        <p className="mt-4 text-lg text-muted">
          Free. Requires {SITE.minAndroid}. Updates arrive inside the app once you have it.
        </p>

        <div className="mt-8 rounded-2xl border border-card-line bg-white p-6 md:p-8">
          {release ? (
            <>
              <Link href="/download/payme.apk" className="block rounded-xl bg-brand px-6 py-5 text-center text-xl font-semibold text-white hover:bg-brand-light">
                Download for Android
              </Link>
              <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-muted">Version</dt>
                  <dd className="mt-1 font-semibold text-ink">{release.version_name}</dd>
                </div>
                <div>
                  <dt className="text-muted">File size</dt>
                  <dd className="mt-1 font-semibold text-ink">{size ?? "Not listed"}</dd>
                </div>
                <div>
                  <dt className="text-muted">Released</dt>
                  <dd className="mt-1 font-semibold text-ink">{released ?? "Not listed"}</dd>
                </div>
              </dl>
              {release.sha256 && (
                <div className="mt-6 rounded-xl bg-canvas p-4">
                  <p className="text-sm font-semibold text-ink">Verify your download</p>
                  <p className="mt-1 text-sm text-muted">The SHA-256 checksum of the file. Compare it with the value you calculate on a computer to confirm the file is unchanged.</p>
                  <code className="mt-2 block break-all text-xs text-ink">{release.sha256}</code>
                </div>
              )}
            </>
          ) : (
            <div className="text-center">
              <p className="text-muted">We could not load the latest version details right now.</p>
              <Link href="/download/payme.apk" className="mt-4 inline-block rounded-xl bg-brand px-6 py-4 font-semibold text-white">
                Download for Android
              </Link>
            </div>
          )}
        </div>

        <div className="mt-6">
          <InAppBrowserNotice />
        </div>

        {notes.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-ink">What is new</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-muted">
              {notes.map(note => (
                <li key={note}>{note.replace(/^[-*•]\s*/, "")}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-ink">How to install</h2>
          <p className="mt-2 text-muted">Android shows a few warnings for apps that are not from the Play Store. This is what to expect.</p>
          <ol className="mt-6 space-y-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border border-card-line bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 rounded-2xl border border-card-line bg-white p-6">
          <h2 className="text-xl font-bold text-ink">Requirements</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-muted">
            <li>{SITE.minAndroid}</li>
            <li>An internet connection to sign in and sync. Some actions save offline and sync later.</li>
            <li>PayMe for iPhone is not available yet.</li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            Need help? <Link href="/support" className="underline underline-offset-4">Contact support</Link> or read the <Link href="/faq" className="underline underline-offset-4">FAQ</Link>.
          </p>
        </section>
      </section>
    </>
  );
}
