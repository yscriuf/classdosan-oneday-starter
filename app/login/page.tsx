import type { Metadata } from "next";
import { login } from "./actions";
import { safeNext } from "@/lib/gate";
import { SERVICE } from "@/lib/service";

export const metadata: Metadata = { title: "비밀번호 입력", robots: { index: false } };

const MESSAGES: Record<string, string> = {
  wrong: "비밀번호가 맞지 않아요. 다시 입력해 주세요.",
  unset: "아직 비밀번호가 설정되지 않아 열 수 없어요. 이 서비스를 만든 분에게 알려 주세요.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const message = error ? MESSAGES[error] : undefined;

  return (
    // Fixed light colors on purpose: this screen must stay readable whatever theme the tool uses.
    <main className="flex min-h-screen flex-1 items-center justify-center bg-white px-6 py-24 text-neutral-900">
      <form action={login} className="w-full max-w-sm space-y-5">
        <div className="space-y-2">
          {SERVICE.name ? (
            <p className="text-sm font-medium text-neutral-500">{SERVICE.name}</p>
          ) : null}
          <h1 className="text-2xl font-semibold tracking-tight">비밀번호를 입력해 주세요</h1>
          <p className="text-sm text-neutral-500">
            {SERVICE.tagline ? `${SERVICE.tagline} ` : ""}비밀번호를 아는 사람만 볼 수 있어요.
          </p>
        </div>
        <input type="hidden" name="next" value={safeNext(next)} />
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-label="비밀번호"
          className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 outline-none focus:border-neutral-500"
        />
        {message ? (
          <p role="alert" className="text-sm text-red-600">
            {message}
          </p>
        ) : null}
        <button
          type="submit"
          className="w-full rounded-lg bg-neutral-900 px-4 py-3 text-base font-medium text-white"
        >
          들어가기
        </button>
      </form>
    </main>
  );
}
