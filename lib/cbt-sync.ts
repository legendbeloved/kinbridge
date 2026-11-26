import type { CbtPaper } from "@/lib/cbt";

/** Fixed school id for Kinbridge Demo in `supabase/seed-cbt.sql` when you map demo data to Postgres. */
export const DEMO_SCHOOL_UUID = process.env.NEXT_PUBLIC_DEMO_SCHOOL_ID ?? "11111111-1111-4111-8111-111111111111";

export async function pushPaperToSupabase(paper: CbtPaper): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch("/api/cbt/papers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paper, schoolId: DEMO_SCHOOL_UUID }),
    });
    const payload = (await res.json()) as { ok?: boolean; message?: string; error?: string };
    if (!res.ok) {
      return { ok: false, message: payload.error ?? "Sync failed" };
    }
    return { ok: true, message: payload.message ?? "Synced" };
  } catch {
    return { ok: false, message: "Could not reach the sync API" };
  }
}
