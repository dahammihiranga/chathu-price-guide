import { NextRequest, NextResponse } from "next/server";
import {
  PRIVATE_HEADERS,
  createAccessSession,
  readRequestAccessSession,
  accessCookieName,
  type Session,
} from "@/lib/priceGuideSession";

function reply(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: PRIVATE_HEADERS });
}

export async function GET(request: NextRequest) {
  const session = readRequestAccessSession(request);
  if (!session) return reply({ error: "Access expired or missing" }, 401);
  return reply({
    remainingMs: session.expiresAt * 1000 - Date.now(),
  });
}

export async function POST(request: NextRequest) {
  // Only this site's own page can initiate the cookie exchange.
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return reply({ error: "Invalid request origin" }, 403);
  }
  try {
    const { token } = await request.json();
    if (typeof token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
      return reply({ error: "Invalid access link" }, 400);
    }
    const base = process.env.PRICE_GUIDE_BACKEND_URL;
    const key = process.env.PRICE_GUIDE_READ_KEY;
    if (
      !base ||
      !key ||
      !process.env.PRICE_GUIDE_SESSION_SECRET ||
      process.env.PRICE_GUIDE_SESSION_SECRET.length < 32
    ) {
      throw new Error("Missing server configuration");
    }
    const upstream = await fetch(
      new URL("/api/price-guide-access?action=activate", base),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Price-Guide-Key": key,
        },
        body: JSON.stringify({ token }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (upstream.status === 403)
      return reply({ error: "Invalid or expired link" }, 403);
    if (!upstream.ok) throw new Error("Access service unavailable");
    const grant = await upstream.json();

    if (grant.kind !== "client" && grant.kind !== "admin") {
      throw new Error("Invalid grant");
    }

    const session: Session =
      grant.kind === "client"
        ? {
            kind: "client",
            expiresAt: grant.expires_at,
            snapshotId: grant.snapshot_id,
          }
        : {
            kind: "admin",
            expiresAt: grant.expires_at,
            snapshotId: null,
          };

    const value = createAccessSession(session);

    const ttl = session.expiresAt - Math.floor(Date.now() / 1000);

    const response = reply({
      success: true,
      snapshotId: session.snapshotId,
    });

    response.cookies.set(accessCookieName(session.snapshotId), value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ttl,
    });
    return response;
  } catch {
    return reply({ error: "Unable to verify access. Please try again." }, 503);
  }
}
