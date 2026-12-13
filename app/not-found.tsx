import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/download", label: "Download PayMe" },
  { href: "/features", label: "Features" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/support", label: "Support" },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-ink">We could not find that page</h1>
      <p className="mt-4 text-muted">The link may be old or mistyped. These pages may help:</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {LINKS.map(link => (
          <li key={link.href}>
            <Link href={link.href} className="block rounded-xl border border-card-line bg-white px-5 py-4 font-semibold text-brand hover:border-brand">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
