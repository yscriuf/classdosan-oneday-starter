"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GATE_COOKIE, gateToken, safeEqual, safeNext } from "@/lib/gate";

export async function login(formData: FormData) {
  const password = process.env.APP_PASSWORD;
  const input = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));

  if (!password) redirect("/login?error=unset");
  if (!safeEqual(input, password)) {
    redirect(`/login?error=wrong&next=${encodeURIComponent(next)}`);
  }

  const jar = await cookies();
  jar.set(GATE_COOKIE, gateToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  redirect(next);
}
