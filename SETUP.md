# Kenyan Farmers Exhibition — Setup Guide

## Current state

The website is fully functional on the front end. All forms validate input,
show honest loading and success states, and include consent and privacy
statements. Forms do **not** currently persist data — they show a local
confirmation that the submission was received.

## Enabling data persistence (Supabase)

A Supabase project is provisioned and credentials are pre-populated in `.env`.
To start saving form submissions, create the database tables and enable
Row Level Security.

### Required tables

One table per form type is recommended. All tables should use `gen_random_uuid()`
primary keys, a `created_at` timestamp, and RLS enabled with insert-only access
for the `anon` role (public visitors can submit, but cannot read other people's
submissions).

1. `farmer_registrations` — Performance Passport / farmer registration form
2. `youth_applications` — Youth Launchpad applications
3. `solution_submissions` — Demonstration Lab solution submissions
4. `opportunity_listings` — Opportunities Exchange listings
5. `exhibitor_registrations` — Exhibition exhibitor sign-ups
6. `partner_enquiries` — Partner & sponsor enquiries
7. `general_contacts` — General contact form submissions

### Example migration (farmer_registrations)

```sql
CREATE TABLE IF NOT EXISTS farmer_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  county text NOT NULL,
  farm_name text,
  livestock_type text,
  herd_size text,
  priority text,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE farmer_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_insert_farmer_registrations"
  ON farmer_registrations FOR INSERT
  TO anon, authenticated WITH CHECK (true);
```

Repeat the same pattern for each table, adjusting columns to match the form
fields defined in `src/data/forms.ts`.

### Wiring the forms to Supabase

In `src/components/DynamicForm.tsx`, replace the simulated submit block:

```typescript
await new Promise((resolve) => setTimeout(resolve, 900));
```

with a real insert:

```typescript
const { error } = await supabase.from(tableName).insert(values);
if (error) throw error;
```

Map each form slug to its table name. Admin review of submissions should be
done through an authenticated Supabase dashboard or a protected admin route —
never through the anon-key client.

## Admin / staff access

Farm-level information, private contacts, applications and sensitive records
must not be publicly exposed. When staff access is needed, create an
authenticated admin route with Supabase Auth (email/password) and policies
scoped to the `authenticated` role for SELECT/UPDATE.

## Environment variables

Already configured in `.env` — do not modify:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

The service role key must never be used in browser code.
