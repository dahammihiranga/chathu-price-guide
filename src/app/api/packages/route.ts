import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, PRIVATE_HEADERS, readAccessSession } from "@/lib/priceGuideSession";
export async function GET(request: NextRequest) {
  // Independently enforce access even if proxy is bypassed or misconfigured.
  if (!readAccessSession(request.cookies.get(ACCESS_COOKIE)?.value)) {
    return NextResponse.json(
      { error: "Access expired or missing" },
      { status: 401, headers: PRIVATE_HEADERS },
    );
  }
  try {
    const base = process.env.PRICE_GUIDE_BACKEND_URL;
    const key = process.env.PRICE_GUIDE_READ_KEY;
    if (!base || !key) throw new Error("Missing configuration");
    const response = await fetch(
      new URL("/api/price-guide?view=public", base),
      {
        headers: { "X-Price-Guide-Key": key },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error("Backend unavailable");
    const data = await response.json();
    if (!readAccessSession(request.cookies.get(ACCESS_COOKIE)?.value)) {
      return NextResponse.json({ error: "Access expired" }, { status: 401, headers: PRIVATE_HEADERS });
    }
    if (!Array.isArray(data.packages)) throw new Error("Invalid response");
    return NextResponse.json(data, {
      headers: PRIVATE_HEADERS,
    });
  } catch {
    return NextResponse.json(
      { error: "Packages temporarily unavailable" },
      { status: 503, headers: PRIVATE_HEADERS },
    );
  }
}
