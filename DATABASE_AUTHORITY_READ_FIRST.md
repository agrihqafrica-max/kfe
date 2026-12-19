# DATABASE AUTHORITY - READ FIRST

This document is the mandatory starting point for every developer, Bolt account, and AI agent working on the Kenyan Farmers & Exhibition (KFE) website. It defines the single authoritative database for the project and the rules for connecting to it.

Read this file completely before making any database-related change.

---

## 1. Authoritative Database

- **Provider:** Supabase (hosted Postgres, Auth, Storage).
- **Role:** ORIGINAL DATABASE OWNER. This is the database the project was created and configured against. It is the only authoritative database for the application.
- **Project name:** Confirm in the Supabase dashboard under the project settings. The name is not recorded in this repository.
- **Project URL and project reference:** Not written in this document. They are supplied through the environment variable `VITE_SUPABASE_URL` (see section 3). The project reference is the subdomain portion of that URL.

## 2. Ownership and Multi-Account Rules

Several Bolt accounts, possibly under different email addresses, may work on this project. The database must not depend on which account is in use.

Every account and agent must:

1. Read this document before any database-related change.
2. Connect to the existing authoritative database using the environment variables in section 3.
3. Respect the existing schema, tables, relationships, storage buckets, and data.
4. Never create a new Supabase project or database for this application.
5. Never replace, reset, disconnect, or overwrite the authoritative database.
6. Never create duplicate tables or migrations without first inspecting the live schema.
7. Apply all schema changes to the same authoritative database so every account sees the same state.

## 3. Environment Configuration

### Required variable names

| Variable | Used by | Purpose | Exposure |
|---|---|---|---|
| `VITE_SUPABASE_URL` | Browser app (`src/lib/supabase.ts`) | Project API endpoint | Public, safe in client code |
| `VITE_SUPABASE_ANON_KEY` | Browser app (`src/lib/supabase.ts`) | Public anon API key, access limited by RLS | Public, safe in client code |
| `SUPABASE_URL` | Server-side code and tooling | Same endpoint as above | Server only |
| `SUPABASE_ANON_KEY` | Server-side code and tooling | Same anon key as above | Server only |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side code only (edge functions) | Bypasses RLS | SECRET, never in client code or documents |
| `SUPABASE_DB_URL` | Direct database tooling | Direct Postgres connection string | SECRET, never in client code or documents |

### Rules

- Never write the values of these variables into this document, source files, commits, or chat messages.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_DB_URL` to the browser. Use them only in server-side code.
- A local `.env` file is for local development only. Do not commit it.
- Credentials are provided by the Bolt project environment. Authorised accounts obtain them from the project owner or the Supabase dashboard (Project Settings, API and Database sections). Do not share them over unsecured channels.

## 4. Authentication and Access Model

- **Public visitors** use the anon key. They can read published content and submit forms. They cannot write content tables.
- **Administrators** sign in with Supabase email and password Auth. Admin access is granted by a row in the `site_admins` table, which links to `auth.users`. Administrator credentials are never stored in this document.
- **Self sign-up is not offered.** Administrator accounts are created by the project owner in the Supabase Auth dashboard, then added to `site_admins`.
- Administrators can change their own password from the Security tab of the admin dashboard.

## 5. Schema and Migration Management

- Migration files live in `supabase/migrations/`. They record the history of schema changes.
- Schema changes are applied to the live database with the Supabase migration tooling available in Bolt. Do not use the Supabase CLI in this environment.
- Before any change, inspect the live schema (tables, columns, policies, buckets) to avoid conflicts.
- No destructive operations without explicit authorisation: no dropping tables, deleting columns, changing column types, renaming tables, or resetting data.
- Every new table must enable row level security and have explicit grants and policies in the same migration.

### Known naming discrepancy

Two migrations were recorded in the live migration history with a doubled `.sql.sql` suffix (`update_contact_email_and_phone` and `create_partner_logos`). The files on disk use a single `.sql` suffix. The schema they describe is in place. Do not re-apply them under new names; treat the on-disk files as the reference.

## 6. Existing Tables

All tables live in the `public` schema and have row level security enabled.

| Table | Purpose | Notes |
|---|---|---|
| `site_profile` | Organisation name, contact details, mission and vision, social links | Single row. Social links left empty are hidden on the site. |
| `events` | Exhibition events with date, time, venue, county, theme, status, poster | Poster images are stored in the `event-images` bucket. |
| `event_gallery` | Photos attached to an event | References `events.id`. |
| `programmes` | The five programmes with steps, key points, and calls to action | Keyed by unique `slug`. |
| `livestock_systems` | Livestock system pages and their sections | Keyed by unique `slug`. |
| `partners` | Partner entries shown on the partner page | |
| `partner_logos` | Logo wall entries | Logos are stored in the `partner-logos` bucket. |
| `opportunities` | Needs and solutions listed on the site | |
| `youth_opportunities` | Youth enterprise opportunities | |
| `form_submissions` | Submissions from public forms | Written by visitors, readable only by administrators. |
| `site_admins` | Allowlist of administrator user IDs | Controls admin access. Linked to `auth.users`. |

Relationships: `event_gallery.event_id` references `events.id`. `site_admins.user_id` references `auth.users.id`.

## 7. Storage Buckets

| Bucket | Visibility | Purpose |
|---|---|---|
| `event-images` | Public read | Event posters and gallery images |
| `partner-logos` | Public read | Partner logo images |

Uploads go through administrator-only policies.

## 8. Edge Functions

No edge functions are currently deployed. Any new function must send its own CORS headers and read secrets only from server-side configuration.

## 9. Approved Access Method

- The browser app reads and writes through the Supabase client created in `src/lib/supabase.ts`, using the anon key and the RLS rules.
- Administrative content changes go through the admin dashboard, which requires an authenticated administrator.
- Direct database work (inspecting schema, applying migrations) must use the approved Bolt Supabase tooling against the authoritative project only.
- Verify reads with the anon key path (the app itself), because privileged tooling bypasses RLS and can show rows the public cannot see.

## 10. Connecting an Additional Account or Environment

1. Open the project in Bolt and confirm the environment variables in section 3 are present. Do not paste their values anywhere.
2. Confirm the application connects to the authoritative project: the site content should match what this document describes (for example, the events and programmes listed in the admin dashboard).
3. Inspect the live schema before making changes.
4. Make changes as migrations against the existing database.
5. Never click any action that creates a new Supabase project for this application.

## 11. Verification Record

Checks performed when this document was written:

- The authoritative database is reachable through the Supabase tooling and returns the tables listed in section 6. See section 12 for the current live data and administrator status.
- Storage buckets `event-images` and `partner-logos` exist and are public.
- The application's only database client is `src/lib/supabase.ts`, configured from `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. No second database client, local database (such as PGlite), or alternate connection configuration was found in the source.
- No edge functions are deployed.
- No `.env` file exists in the working copy. Values come from the Bolt environment.

If any of these facts change, update this document in the same change.


## 12. Live verification update — 2026-12-19

The live project was rechecked against this document.

- Project is reachable and healthy on PostgreSQL 17.
- The 11 public application tables exist and all have RLS enabled.
- The event-recap migration is applied: `events` now includes `slug`, `summary`, `description`, `highlights`, `video_url`, and `published`.
- The RLS/index optimisation migration is also applied. The performance advisor no longer reports the auth RLS initialisation-plan warnings or the missing event-gallery foreign-key index; the new gallery index is naturally unused until gallery records exist.
- Public storage buckets `event-images` and `partner-logos` exist.
- Public content tables are currently empty; `site_profile` has its single profile row. No content seed has been imported yet.
- The admin allowlist currently has no member. An Auth account exists, but it does not match the pending invitation email, so no admin membership has been granted. Confirm the intended administrator email before changing the invitation.
- `private.site_admin_invites` has RLS disabled, but the `private` schema has no USAGE grant to `anon` or `authenticated`, and the table grants are limited to `postgres`. The Supabase advisor still flags the missing RLS setting. Review and remediate this warning with a deliberate private-schema policy design; do not expose this table to browser roles.
- The source code now checks the `site_admins` allowlist on login/dashboard access and does not report form success when Supabase is unavailable.
- The old setup instructions claiming forms are local-only have been replaced by this guide.
