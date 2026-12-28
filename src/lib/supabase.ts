import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://nhbhesasiublugienrdq.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_-6q4-Y8_Lyo5e8PBdegLjA_IuKqujat';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
