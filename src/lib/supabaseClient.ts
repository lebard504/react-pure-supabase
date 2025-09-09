import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL as string;
const key = process.env.SUPABASE_ANON_KEY as string;

export const supabasePersistent = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true }, 
});

export const supabaseEphemeral = createClient(url, key, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storage: window.sessionStorage,
  },
});