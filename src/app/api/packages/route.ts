import { NextResponse } from "next/server";
export async function GET() {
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
    if (!Array.isArray(data.packages)) throw new Error("Invalid response");
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Packages temporarily unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
