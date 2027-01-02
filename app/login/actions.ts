"use server";

import { redirect } from "next/navigation";
import { logIn, logOut } from "@/lib/auth";

export type LoginState = { message?: string };

/** 로그인한 뒤 돌아갈 수 있는 화면. 다른 주소를 넣어 보내도 이 밖으로는 가지 않는다. */
const RETURN_PATH = /^\/(diaries\/(new|[a-z0-9-]+\/edit)|photos\/(new|edit\/[a-z0-9-]+))$/;

export async function loginAction(_state: LoginState, form: FormData): Promise<LoginState> {
  const result = await logIn(String(form.get("password") ?? ""));
  if (result === "wait") return { message: "여러 번 틀렸어요. 15분 뒤에 다시 해 주세요." };
  if (result === "wrong") return { message: "비밀번호가 달라요." };
  const returnTo = String(form.get("returnTo") ?? "");
  redirect(RETURN_PATH.test(returnTo) ? returnTo : "/login");
}

export async function logoutAction(): Promise<void> {
  await logOut();
  redirect("/login");
}
