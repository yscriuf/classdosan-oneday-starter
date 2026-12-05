// Temporary password gate for the main service (/app).
// The password lives in the APP_PASSWORD environment variable (.env locally, Vercel env in production).
import { createHash, timingSafeEqual } from "node:crypto";

export const GATE_COOKIE = "app_gate";

// The cookie stores a hash, never the password itself.
export function gateToken(password: string): string {
  return createHash("sha256").update(`app-gate:${password}`).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

// Only allow redirects back into the main service.
export function safeNext(next: string | undefined | null): string {
  return next && /^\/app(\/|$|\?)/.test(next) ? next : "/app";
}
