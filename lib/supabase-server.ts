import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

// Admin client — service role, used only in API routes (server-side)
export function createAdminClient() {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    throw new Error('Supabase admin credentials not configured');
  }
  return createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}

// Public client — anon key, for server-side data reads
export function createPublicClient() {
  if (!SUPABASE_URL || !ANON_KEY) {
    throw new Error('Supabase public credentials not configured');
  }
  return createClient(SUPABASE_URL, ANON_KEY, {
    auth: { persistSession: false },
  });
}
