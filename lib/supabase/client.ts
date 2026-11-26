// Demo-mode stub — no @supabase/supabase-js installed.
// All Supabase calls are skipped when env vars are absent.

export type SupabaseClient = {
  from: (table: string) => {
    select: (...args: unknown[]) => Promise<{ data: unknown[]; error: null }>;
    insert: (...args: unknown[]) => Promise<{ data: unknown; error: null }>;
    upsert: (...args: unknown[]) => Promise<{ data: unknown; error: null }>;
    update: (...args: unknown[]) => Promise<{ data: unknown; error: null }>;
    delete: () => Promise<{ data: unknown; error: null }>;
  };
};

function createDemoClient(): SupabaseClient {
  const noOp = async () => ({ data: [], error: null });
  const chain = () => ({ select: noOp, insert: noOp, upsert: noOp, update: noOp, delete: noOp });
  return { from: () => chain() };
}

let browserClient: SupabaseClient | null = null;

export function supabaseConfigured() {
  return false; // Always demo-mode without env vars
}

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!supabaseConfigured()) return null;
  if (!browserClient) browserClient = createDemoClient();
  return browserClient;
}
