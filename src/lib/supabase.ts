import { createClient } from '@supabase/supabase-js';

/** Supabase client — tables and RLS are provisioned via migrations. */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const supabaseConfigured = Boolean(url && anonKey);
