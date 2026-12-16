import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, PRIVATE_HEADERS, readAccessSession } from "@/lib/priceGuideSession";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Keep the public entrance/expired screens, exchange endpoint and static assets available.
  if (path.startsWith("/_next/") || path.startsWith("/images/") ||
      path.startsWith("/fonts/") || ["/favicon.ico", "/icon.png", "/robots.txt"].includes(path)) {
    return NextResponse.next();
  }
  if (path === "/access" || path === "/expired" || path === "/api/access") {
    const response = NextResponse.next();
    for (const [key, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(key, value);
    return response;
  }

  const session = readAccessSession(request.cookies.get(ACCESS_COOKIE)?.value);
  if (!session) {
    if (path.startsWith("/api/")) {
      return NextResponse.json({ error: "Access expired or missing" }, {
        status: 401, headers: PRIVATE_HEADERS,
      });
    }
    const target = new URL("/expired", request.url);
    return NextResponse.redirect(target, { headers: PRIVATE_HEADERS });
  }
  const response = NextResponse.next();
  for (const [key, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(key, value);
  return response;
}

export const config = { matcher: ["/:path*"] };
