import { NextRequest, NextResponse } from "next/server";

import {
  PRIVATE_HEADERS,
  readRequestAccessSession,
} from "@/lib/priceGuideSession";

export async function GET(request: NextRequest) {

  const session = readRequestAccessSession(request);

  if (!session) {
    return NextResponse.json(
      { error: "Access expired or missing" },
      {
        status: 401,
        headers: PRIVATE_HEADERS,
      }
    );
  }

  try {
    const base = process.env.PRICE_GUIDE_BACKEND_URL;
    const key = process.env.PRICE_GUIDE_READ_KEY;

    if (!base || !key) {
      throw new Error("Missing configuration");
    }

    const headers: Record<string, string> = {
      "X-Price-Guide-Key": key,
    };

    const view =
      session.kind === "client"
        ? "snapshot"
        : "public";

    if (session.kind === "client") {
      headers["X-Price-Guide-Snapshot"] =
        session.snapshotId;
    }

    const response = await fetch(
      new URL(`/api/price-guide?view=${view}`, base),
      {
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (
      response.status === 401 ||
      response.status === 403
    ) {
      return NextResponse.json(
        { error: "Access expired or invalid" },
        {
          status: 401,
          headers: PRIVATE_HEADERS,
        }
      );
    }

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    const data = await response.json();

    if (!readRequestAccessSession(request)) {
      return NextResponse.json(
        { error: "Access expired" },
        {
          status: 401,
          headers: PRIVATE_HEADERS,
        }
      );
    }

    if (!Array.isArray(data.packages)) {
      throw new Error("Invalid response");
    }

    return NextResponse.json(data, {
      headers: PRIVATE_HEADERS,
    });

  } catch {
    return NextResponse.json(
      { error: "Packages temporarily unavailable" },
      {
        status: 503,
        headers: PRIVATE_HEADERS,
      }
    );
  }
}