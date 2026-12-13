# getpayme

The public website for PayMe, the stock, sales and M-Pesa app for shops in Kenya by ProtoPulse Technologies.

Live address (once deployed): https://get.protopulsetechnologies.co.ke

## What the site does

- Sells the app: home, features, about, FAQ and support pages.
- Gives one-tap Android downloads. `/download` shows the newest version, size, release date, SHA-256 checksum, what is new and install steps.
- Shows reviews from the app (`/reviews`), with the average, the distribution and pagination.
- `/download/payme.apk` is a stable link that always redirects to the newest release. Share this link.

The site has no database, no login and no forms. It reads two public endpoints from the PayMe API on the server:

| Endpoint | Used for |
| --- | --- |
| `GET /api/app/version?platform=android&build=0` | Newest release: version, size, checksum, notes, download URL |
| `GET /api/reviews?limit=&offset=` | Published reviews and the summary |

Responses are `{ success: true, data }`. Every page still renders if the API is down. Reviews then show an empty state, and the download falls back to `APK_URL`.

## Run it locally

Requirements: Node 20 or newer.

```powershell
npm install
Copy-Item .env.example .env.local   # then edit values if needed
npm run dev
```

Open http://localhost:3000.

Other commands:

- `npm run build` builds for production.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.

## Environment variables

All variables are server-side. Copy `.env.example` to `.env.local` for local work. Never commit real values.

| Variable | Purpose | Default |
| --- | --- | --- |
| `API_BASE_URL` | PayMe API the site reads from | `https://payme.protopulsetechnologies.co.ke` |
| `SITE_URL` | Canonical address of this site, used in metadata, the sitemap and structured data | `https://get.protopulsetechnologies.co.ke` |
| `APK_URL` | Fallback APK link, used only when the API has no published release. Must be HTTPS. | none |

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import the `Hamis254/getpayme` repository.
2. Framework preset: Next.js. Build command and output directory: leave the defaults.
3. Add the environment variables above under **Settings → Environment Variables**. Set `SITE_URL` to `https://get.protopulsetechnologies.co.ke`.
4. Deploy.
5. Under **Settings → Domains**, add `get.protopulsetechnologies.co.ke`. Vercel shows the DNS record to add. At the DNS provider for `protopulsetechnologies.co.ke`, add the CNAME that Vercel gives you, pointing `get` at `cname.vercel-dns.com` (or the exact target Vercel shows).
6. Check these work on the live domain: `/`, `/download`, `/download/payme.apk` (should land on the APK file), `/reviews`, `/sitemap.xml`, `/robots.txt`.

## Search Console

1. In Google Search Console, add a **URL-prefix** property for `https://get.protopulsetechnologies.co.ke/`.
2. Verify ownership (the DNS or HTML tag method both work).
3. Under **Sitemaps**, submit `sitemap.xml`.
4. Under **URL Inspection**, request indexing for `/` and `/download`.

## About the APK and Google search

An APK file cannot be embedded in Google search results. This site helps in two ways. The `/download` page is a normal, indexable page that targets searches such as "payme apk download", and it carries structured data (`SoftwareApplication`) that describes the app and its latest version. The file itself is behind `/download/payme.apk`, which sends `X-Robots-Tag: noindex` and is disallowed in `robots.txt`, so Google indexes the page and not the binary.

## Structure

```
app/                  pages, route handlers, sitemap, robots, manifest, OG image
  download/payme.apk  302 redirect to the newest release
components/           layout pieces, stars, phone mock-up, in-app browser notice
lib/api.ts            server-side API reads with timeouts and null fallbacks
lib/site.ts           public company and contact facts, navigation
lib/format.ts         formatting helpers and safe JSON-LD serialisation
public/               logo and icon files
```

Styles use the colours from the PayMe app (`payme_app/lib/core/theme/app_colors.dart`), with Poppins from `next/font`.

## Open items before launch

- Privacy policy and terms are **drafts** and are marked as such on the page. They need review by ProtoPulse Technologies.
- The phone mock-up on the home page is decoration. Replace it with real app screenshots when they are available.
- The `/reviews` page depends on the reviews endpoint being deployed to the production API.
