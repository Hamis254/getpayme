import Image from "next/image";
import Link from "next/link";
import { FOOTER_GROUPS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <div className="flex items-center gap-2 font-bold text-brand">
            <Image src="/payme-logo.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" />
            PayMe
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Stock, sales and M-Pesa for shops in Kenya. Built in {SITE.location} by {SITE.company}.
          </p>
          <p className="mt-4 text-sm">
            <a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>

        {FOOTER_GROUPS.map(group => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold text-ink">{group.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {group.links.map(link => (
                <li key={link.href}>
                  {link.href.startsWith("http") ? (
                    <a className="hover:text-brand" href={link.href}>{link.label}</a>
                  ) : (
                    <Link className="hover:text-brand" href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">
          © {new Date().getFullYear()} {SITE.company}. PayMe is a product of {SITE.company}.
        </p>
      </div>
    </footer>
  );
}
