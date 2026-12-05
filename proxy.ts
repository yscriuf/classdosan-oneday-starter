// Locks the main service (/app). The intro page (/) stays public.
// Next.js 16: this file replaces middleware.ts.
import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, safeEqual } from "@/lib/gate";

export function proxy(request: NextRequest) {
  const password = process.env.APP_PASSWORD;
  const url = request.nextUrl.clone();

  if (!password) {
    // No password set: open on this computer, closed once deployed.
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    url.pathname = "/login";
    url.search = "?error=unset";
    return NextResponse.redirect(url);
  }

  const cookie = request.cookies.get(GATE_COOKIE)?.value ?? "";
  if (safeEqual(cookie, gateToken(password))) return NextResponse.next();

  const next = request.nextUrl.pathname + request.nextUrl.search;
  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(next)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/app", "/app/:path*"],
};
