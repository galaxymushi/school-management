import { createBrowserClient } from "@supabase/ssr";

// Browser client. Uses only the public anon key.
// NEVER put the privileged service-role key in frontend code.
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Copy .env.example to .env.local and fill in your Supabase values.",
    );
  }

  return createBrowserClient(url, anonKey);
}
