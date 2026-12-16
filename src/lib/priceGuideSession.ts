// Server-only: imported by route handlers and Next.js 16 proxy.
import { createHmac, timingSafeEqual } from "node:crypto";

export const ACCESS_COOKIE = "cwp_price_guide_access";
export const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
};

type Session = { kind: "client" | "admin"; expiresAt: number };
const MAX_SECONDS = 7 * 24 * 60 * 60;

function sign(value: string) {
  const secret = process.env.PRICE_GUIDE_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("Missing session secret");
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createAccessSession(session: Session) {
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(session.expiresAt) ||
      session.expiresAt <= now ||
      session.expiresAt > now + MAX_SECONDS ||
      !["client", "admin"].includes(session.kind)) {
    throw new Error("Invalid grant");
  }
  const value = `v1.${session.kind}.${session.expiresAt}`;
  return `${value}.${sign(value)}`;
}

export function readAccessSession(cookie?: string): Session | null {
  if (!cookie) return null;
  const match = /^v1\.(client|admin)\.(\d{1,12})\.([A-Za-z0-9_-]{43})$/.exec(cookie);
  if (!match) return null;
  const [, kind, expiry, supplied] = match;
  try {
    const value = `v1.${kind}.${expiry}`;
    const actual = Buffer.from(supplied, "ascii");
    const expected = Buffer.from(sign(value), "ascii");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    const expiresAt = Number(expiry);
    if (expiresAt <= Math.floor(Date.now() / 1000)) return null;
    return { kind: kind as Session["kind"], expiresAt };
  } catch {
    return null;
  }
}
