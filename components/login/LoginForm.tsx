"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/login/actions";

/** returnTo 를 주면 로그인한 뒤 그 화면으로 돌아간다. */
export function LoginForm({ ready, returnTo }: { ready: boolean; returnTo?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});

  return (
    <form action={action}>
      <h1 className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em]">보호자 로그인</h1>
      <p className="mt-2.5 text-shade">차돌이 보호자만 들어올 수 있어요.</p>
      {ready ? null : <p className="mt-4 font-semibold">아직 비밀번호를 정하지 않았어요.</p>}
      <label htmlFor="password" className="mb-2 mt-7 block font-semibold">
        비밀번호
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className="min-h-14 w-full rounded-xl border border-shade bg-paper px-4"
      />
      <p role="alert" className="mt-3 font-semibold">
        {state.message}
      </p>
      {returnTo ? <input type="hidden" name="returnTo" value={returnTo} /> : null}
      <button type="submit" disabled={pending || !ready} className="btn mt-4 w-full disabled:opacity-60">
        {pending ? "확인하는 중" : "로그인"}
      </button>
    </form>
  );
}
