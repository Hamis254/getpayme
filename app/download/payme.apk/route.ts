import { NextResponse } from "next/server";
import { getLatestRelease, isHttps } from "@/lib/api";
import { SITE } from "@/lib/site";

// A stable link that always points at the newest release. Share this one forever.
// It redirects instead of serving the file, so the APK host can change without
// breaking links. X-Robots-Tag stops search engines indexing the binary itself.
export async function GET() {
  const release = await getLatestRelease();
  const fallback = process.env.APK_URL;

  let target: string;
  if (release) {
    target = release.download_url;
  } else if (isHttps(fallback)) {
    target = fallback;
  } else {
    target = `${SITE.url}/download`;
  }

  return NextResponse.redirect(target, {
    status: 302,
    headers: {
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=0, s-maxage=300",
    },
  });
}
