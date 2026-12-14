import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "PayMe POS Kenya: stock, sales and M-Pesa app for shops",
    template: "%s | PayMe POS Kenya",
  },
  description: SITE.description,
  applicationName: "PayMe POS Kenya",
  keywords: ["payme pos kenya", "payme pos", "payme kenya", "payme by protopulse", "stock and sales app kenya", "payme apk download", "M-Pesa shop app", "point of sale kenya"],
  authors: [{ name: SITE.company, url: SITE.companyUrl }],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    type: "website",
    siteName: "PayMe POS Kenya",
    locale: "en_KE",
    url: "/",
    title: "PayMe POS Kenya: stock, sales and M-Pesa app for shops",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: "PayMe POS Kenya: stock, sales and M-Pesa app for shops", description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#345b79",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.company,
  url: SITE.companyUrl,
  logo: `${SITE.url}/icon.png`,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <JsonLd data={organization} />
        <JsonLd data={websiteSchema} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
