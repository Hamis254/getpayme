"use client";

import { useState, useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";

// Social-app browsers (TikTok, Instagram, Facebook, Snapchat) and Android WebViews
// often block APK downloads. Detect them on the device and explain what to do.
// This is the only client component on the site, and it renders nothing for normal browsers.
const IN_APP = /musical_ly|trill_|BytedanceWebview|TikTok|Instagram|FBAN|FBAV|FB_IAB|Snapchat|;\s*wv\)/i;

const noSubscribe = () => () => {};

export function InAppBrowserNotice() {
  // Server render and first paint say "not in-app"; the real answer arrives on the client.
  const inApp = useSyncExternalStore(
    noSubscribe,
    () => IN_APP.test(navigator.userAgent || ""),
    () => false,
  );
  const [copied, setCopied] = useState(false);
  const pageUrl = `${SITE.url}/download`;

  if (!inApp) return null;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside role="note" className="rounded-2xl border border-amber/40 bg-white p-5">
      <p className="font-semibold text-ink">Open this page in your phone browser</p>
      <p className="mt-2 text-sm text-muted">
        Downloads often do not work inside this app. Tap the three dots at the top right, choose
        “Open in browser” (or “Open in Chrome”), then tap Download again. You can also copy the link below and paste it into Chrome.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input readOnly value={pageUrl} aria-label="Download page link" className="min-w-0 flex-1 rounded-lg border border-line bg-canvas px-3 py-2 text-sm" />
        <button type="button" onClick={copyLink} className="rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand">
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
    </aside>
  );
}
