// Locks the whole site. Only the password screen (/login) is open.
// Set LOCKED to false in lib/service.ts to publish without a password.
// Next.js 16: this file replaces middleware.ts.
import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, safeEqual } from "@/lib/gate";
import { LOCKED } from "@/lib/service";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (!LOCKED) return NextResponse.next();
  if (pathname === "/login") return NextResponse.next();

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

  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next.js build assets and the favicon goes through the lock,
  // including pages, API routes and files in public/.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
