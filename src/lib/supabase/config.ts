/**
 * Supabase connection settings, read from environment variables.
 *
 * These are the *public* project URL and publishable (anon) key. They are safe
 * in the browser because access is enforced by Row Level Security in the
 * database. Service-role keys must never appear in this app's code.
 *
 * When the variables are missing (for example, a fresh clone with no
 * `.env.local`), the app still runs on mock data and auth is simply switched
 * off, so designers can work on the UI without a Supabase project.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabasePublishableKey,
);
