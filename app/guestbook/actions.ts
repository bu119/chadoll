"use server";

import { updateTag } from "next/cache";
import { GuestError, type GuestInput } from "@/lib/guest";
import { addGuestEntry, deleteGuestEntry, editGuestEntry } from "@/lib/guestbook";

export type GuestResult = { ok: true } | { ok: false; message: string };

async function run(work: () => Promise<void>): Promise<GuestResult> {
  try {
    await work();
  } catch (error) {
    if (error instanceof GuestError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "잘 안됐어요. 다시 눌러 주세요." };
  }
  updateTag("guestbook");
  return { ok: true };
}

export async function addGuestEntryAction(input: GuestInput): Promise<GuestResult> {
  return run(() => addGuestEntry(input));
}

export async function editGuestEntryAction(id: number, input: GuestInput): Promise<GuestResult> {
  return run(() => editGuestEntry(id, input));
}

export async function deleteGuestEntryAction(id: number): Promise<GuestResult> {
  return run(() => deleteGuestEntry(id));
}
