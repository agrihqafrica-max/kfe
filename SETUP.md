# Kenyan Farmers Exhibition — Setup & Operations

## Authoritative backend

The live KFE application uses the existing Supabase project configured by the Bolt environment. The browser client in `src/lib/supabase.ts` reads only:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never put a service-role key or database password in browser code, public files, or Git commits. Do not create a second Supabase project or reset the existing database.

## Database model

The public content tables are:

- `site_profile`
- `events` and `event_gallery`
- `programmes`
- `livestock_systems`
- `partners` and `partner_logos`
- `opportunities`
- `youth_opportunities`
- `form_submissions`
- `site_admins`

The public website can read published content. Public visitors can insert form submissions but cannot read or manage them. Content writes and Storage uploads/deletes require a signed-in user whose ID is present in `site_admins`.

## Forms

All website forms write to `form_submissions` with a `form_slug` and JSON `data` payload. The form UI must show success only after Supabase confirms the insert. If Supabase is not configured or the insert fails, the visitor must see a submission error and be invited to try again later.

## Administrator access

Self-registration is disabled. An administrator must first exist in Supabase Auth and then be explicitly authorised through the trusted invitation workflow. A normal authenticated user is not an administrator. The application checks `site_admins` before allowing access to the admin dashboard.

Do not manually add an administrator based only on a display name or an unverified email. Confirm the intended admin email with the project owner.

## Storage

- `event-images`: public reads for event posters, event gallery, and approved site images.
- `partner-logos`: public reads for partner logos.
- Upload, update, and delete policies require KFE admin membership.

## Migrations

Migration files live in `supabase/migrations/`. Inspect the live schema and migration history before applying any migration. Never re-run an existing migration under a different name. Prefer additive changes and include explicit RLS, grants, and policies for every new exposed table.

## Operational checks

Before release:

1. Confirm the browser environment points to the authoritative Supabase project.
2. Verify public reads and form submission with the anon client.
3. Verify non-admin authenticated users cannot access the admin dashboard or write content.
4. Verify an approved admin can create/update/delete content and upload images.
5. Verify form submissions are visible only to administrators.
6. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
7. Check Supabase security and performance advisors and review all remaining warnings.

Do not claim an admin login or production release is verified until the matching admin account and end-to-end flows have been tested.
