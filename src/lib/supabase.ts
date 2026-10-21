import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client — integration-ready.
 *
 * The project's Supabase URL and anon key are read from environment variables
 * (pre-populated in .env). A database has not yet been created on this project,
 * so the forms currently show honest local success states and do not persist.
 *
 * To enable persistence, create the relevant tables (e.g. registrations,
 * applications, opportunities) with RLS enabled, then replace the simulated
 * submit in DynamicForm.tsx with an insert against the appropriate table.
 *
 * See SETUP.md for the full migration SQL and required tables.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const supabaseConfigured = Boolean(url && anonKey);
