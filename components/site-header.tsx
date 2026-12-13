import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand" aria-label="PayMe home">
          <Image src="/payme-logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" priority />
          <span className="text-lg">PayMe</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium md:flex">
          {NAV.map(item => (
            <Link key={item.href} href={item.href} className="text-ink hover:text-brand">
              {item.label}
            </Link>
          ))}
          <Link href="/download/payme.apk" className="rounded-full bg-brand px-4 py-2 text-white hover:bg-brand-light">
            Download APK
          </Link>
        </nav>

        {/* Mobile menu uses <details>, so it needs no client JavaScript. */}
        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded-md border border-line px-3 py-2 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-56 rounded-xl border border-line bg-white p-2 shadow-lg">
            {NAV.map(item => (
              <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-3 text-ink hover:bg-canvas">
                {item.label}
              </Link>
            ))}
            <Link href="/download/payme.apk" className="mt-1 block rounded-lg bg-brand px-3 py-3 text-center font-semibold text-white">
              Download APK
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
