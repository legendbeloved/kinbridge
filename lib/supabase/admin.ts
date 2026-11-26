// Demo-mode stub — no @supabase/supabase-js installed.
// Server-only client stub for trusted sync routes.
import type { SupabaseClient } from "./client";

let adminClient: SupabaseClient | null = null;

function createDemoClient(): SupabaseClient {
  const noOp = async () => ({ data: [], error: null });
  const chain = () => ({ select: noOp, insert: noOp, upsert: noOp, update: noOp, delete: noOp });
  return { from: () => chain() };
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!adminClient) adminClient = createDemoClient();
  return adminClient;
}

export function cbtRemoteReady() {
  return Boolean(getSupabaseAdminClient());
}
