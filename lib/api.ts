// Server-side reads from the PayMe API. Every function returns null instead of
// throwing, so each page still renders when the API is down or blocks us.
// Responses look like { success: true, data }. Shapes were checked against the
// payme backend source (appReview.service.js and appRelease.service.js).

const API_BASE = (process.env.API_BASE_URL || "https://payme.protopulsetechnologies.co.ke").replace(/\/+$/, "");
const USER_AGENT = "payme-site/1.0";
const TIMEOUT_MS = 5000;
const REVALIDATE_SECONDS = 300;

export type ReviewSummary = {
  count: number;
  average: number;
  distribution: Record<"1" | "2" | "3" | "4" | "5", number>;
};

export type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type ReviewsPage = {
  summary: ReviewSummary;
  reviews: Review[];
  has_more: boolean;
};

export type Release = {
  version_name: string;
  build_number: number;
  release_notes: string | null;
  download_url: string;
  sha256: string | null;
  size_bytes: number | null;
  published_at: string;
};

async function getData<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { success?: boolean; data?: T };
    if (!body || body.success !== true || body.data == null) return null;
    return body.data;
  } catch {
    return null;
  }
}

/** Published reviews, 20 per page at most. Null when the API is unreachable. */
export function getReviews(limit = 20, offset = 0): Promise<ReviewsPage | null> {
  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 50);
  const safeOffset = Math.max(Math.trunc(offset), 0);
  return getData<ReviewsPage>(`/api/reviews?limit=${safeLimit}&offset=${safeOffset}`);
}

/** The newest active Android release, or null when none is published or the API is down. */
export async function getLatestRelease(): Promise<Release | null> {
  const data = await getData<{ latest: Release | null }>(
    "/api/app/version?platform=android&build=0",
  );
  const latest = data?.latest ?? null;
  if (!latest || !isHttps(latest.download_url)) return null;
  return latest;
}

export function isHttps(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
