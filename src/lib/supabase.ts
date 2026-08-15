import { createClient } from "@supabase/supabase-js";

// Vite inlines VITE_* into the client bundle, but the TanStack Start SSR
// runtime does not always receive them, so also check process.env as a
// fallback for the server pass.
const processEnv =
  typeof process !== "undefined" && process.env ? process.env : undefined;

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  processEnv?.VITE_SUPABASE_URL;
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ??
  processEnv?.VITE_SUPABASE_ANON_KEY;

// During SSR the credentials may be absent. Fall back to a syntactically valid
// placeholder so `createClient` does not throw and crash the server render —
// all Supabase reads happen client-side (React Query), where the real,
// bundle-inlined credentials are always present.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "public-anon-key-placeholder",
);
