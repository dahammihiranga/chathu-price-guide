// Server-only: imported by route handlers and Next.js 16 proxy.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const ACCESS_COOKIE = "cwp_price_guide_access";

export const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
};

export type Session =
  | {
      kind: "client";
      expiresAt: number;
      snapshotId: string;
    }
  | {
      kind: "admin";
      expiresAt: number;
      snapshotId: null;
    };

const MAX_SECONDS = 7 * 24 * 60 * 60;
const SNAPSHOT_ID = /^[a-f0-9]{64}$/;

function sign(value: string) {
  const secret = process.env.PRICE_GUIDE_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Missing session secret");
  }

  return createHmac("sha256", secret)
    .update(value)
    .digest("base64url");
}

export function accessCookieName(
  snapshotId: string | null
) {
  return snapshotId === null
    ? ACCESS_COOKIE
    : `${ACCESS_COOKIE}_${snapshotId}`;
}

export function createAccessSession(session: Session) {
  const now = Math.floor(Date.now() / 1000);

  if (
    !Number.isSafeInteger(session.expiresAt) ||
    session.expiresAt <= now ||
    session.expiresAt > now + MAX_SECONDS ||
    !["client", "admin"].includes(session.kind) ||
    (
      session.kind === "client" &&
      (
        typeof session.snapshotId !== "string" ||
        !SNAPSHOT_ID.test(session.snapshotId)
      )
    ) ||
    (
      session.kind === "admin" &&
      session.snapshotId !== null
    )
  ) {
    throw new Error("Invalid grant");
  }

  const value =
    `v2.${session.kind}.${session.expiresAt}.${session.snapshotId ?? "-"}`;

  return `${value}.${sign(value)}`;
}

export function readAccessSession(
  cookie?: string
): Session | null {
  if (!cookie) return null;

  const match =
    /^v2\.(client|admin)\.(\d{1,12})\.(-|[a-f0-9]{64})\.([A-Za-z0-9_-]{43})$/.exec(
      cookie
    );

  if (!match) return null;

  const [, kind, expiry, snapshot, supplied] = match;

  try {
    const value = `v2.${kind}.${expiry}.${snapshot}`;

    const actual = Buffer.from(supplied, "ascii");
    const expected = Buffer.from(sign(value), "ascii");

    if (
      actual.length !== expected.length ||
      !timingSafeEqual(actual, expected)
    ) {
      return null;
    }

    const expiresAt = Number(expiry);

    if (
      !Number.isSafeInteger(expiresAt) ||
      expiresAt <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    if (
      kind === "client" &&
      SNAPSHOT_ID.test(snapshot)
    ) {
      return {
        kind,
        expiresAt,
        snapshotId: snapshot,
      };
    }

    if (kind === "admin" && snapshot === "-") {
      return {
        kind,
        expiresAt,
        snapshotId: null,
      };
    }

    return null;

  } catch {
    return null;
  }
}

export function readRequestAccessSession(
  request: NextRequest
): Session | null {
  const guide = request.nextUrl.searchParams.get("guide");

  if (guide !== null && !SNAPSHOT_ID.test(guide)) {
    return null;
  }

  const session = readAccessSession(
    request.cookies.get(accessCookieName(guide))?.value
  );

  if (!session || session.snapshotId !== guide) {
    return null;
  }

  return session;
}