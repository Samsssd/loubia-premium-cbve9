import { createClient } from "@supabase/supabase-js";

// Shared browser Supabase client. Reads public env vars (safe to expose).
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
