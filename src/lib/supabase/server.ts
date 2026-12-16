import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Server client (Server Components / Route Handlers / Server Actions).
// Uses only the public anon key. Row Level Security in Postgres
// decides what each signed-in user can see.
// NEVER put the privileged service-role key here or anywhere in git.
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Copy .env.example to .env.local and fill in your Supabase values.",
    );
  }

  // Next.js 16: cookies() is async.
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component, where cookies cannot be set.
          // Safe to ignore here; a later middleware step will refresh sessions.
        }
      },
    },
  });
}
