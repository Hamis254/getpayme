// Public facts about PayMe and Protopulse Technologies. Every value here comes from
// the apps and the company site. Change the contact details here only.

export const SITE = {
  name: "PayMe",
  appName: "PayMe POS Kenya",
  company: "ProtoPulse Technologies",
  companyUrl: "https://protopulsetechnologies.co.ke",
  url: (process.env.SITE_URL || "https://get.protopulsetechnologies.co.ke").replace(/\/+$/, ""),
  description:
    "PayMe is a stock, sales and M-Pesa app for shops and small businesses in Kenya. Keep stock, record sales, track credit and expenses, and see your figures from any Android phone.",
  email: "protopulsetechnologies@gmail.com",
  phone: "0746 478 955",
  whatsapp: "https://wa.me/254746478955",
  location: "Nairobi, Kenya",
  minAndroid: "Android 7.0 (Nougat) or newer",
  appPackage: "payme.protopulsetechnologies.co.ke",
} as const;

export const NAV = [
  { href: "/features", label: "Features" },
  { href: "/download", label: "Download" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/download", label: "Download the app" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About PayMe" },
      { href: SITE.companyUrl, label: "ProtoPulse Technologies" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/support", label: "Support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
    ],
  },
] as const;
