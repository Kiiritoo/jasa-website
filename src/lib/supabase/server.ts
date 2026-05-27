import { createClient } from '@supabase/supabase-js'

/**
 * Creates a Supabase server-side client.
 * Uses the service role key (bypasses RLS) if available,
 * otherwise falls back to the publishable/anon key.
 */
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!

  return createClient(url, key, {
    auth: { persistSession: false },
  })
}
