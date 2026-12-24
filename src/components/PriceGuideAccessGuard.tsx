"use client";

import { useEffect } from "react";

// UX only: proxy and the data route independently enforce the signed server expiry.
export default function PriceGuideAccessGuard() {
  useEffect(() => {
    let disposed = false;
    let checking = false;
    let timer: number | undefined;
    const expire = () => {
      if (!disposed) window.location.replace("/expired");
    };
    async function check() {
      if (checking || disposed) return;
      checking = true;
      const start = performance.now();
      try {
        const guide = new URLSearchParams(
  window.location.search
).get("guide");

const accessUrl =
  guide !== null
    ? `/api/access?guide=${encodeURIComponent(guide)}`
    : "/api/access";

const response = await fetch(accessUrl, {
  cache: "no-store",
  signal: AbortSignal.timeout(8000),
});
        if (disposed) return;
        if (!response.ok) { expire(); return; }
        const { remainingMs } = await response.json();
        if (disposed) return;
        if (typeof remainingMs !== "number" || !Number.isFinite(remainingMs)) {
          expire(); return;
        }
        const remaining = remainingMs - (performance.now() - start);
        if (remaining <= 0) { expire(); return; }
        window.clearTimeout(timer);
        // The longest supported session is 7 days, below the setTimeout limit.
        timer = window.setTimeout(expire, remaining);
      } catch {
        // Fail closed if the session cannot be checked.
        expire();
      } finally {
        checking = false;
      }
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
    };
    void check();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", check);
    window.addEventListener("pageshow", check);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", check);
      window.removeEventListener("pageshow", check);
    };
  }, []);
  return null;
}
