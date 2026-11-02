# Project memory

## Product intent & audience

- Kenyan Farmers Exhibition website — public-facing event/exhibition platform.
- Audiences: farmers (public visitors), partner organizations (sponsors/partners), and admin/staff managing content.
- Core features include exhibiting partners via a logo wall, partner management in admin panel, and admin authentication/security management.

## Brand personality & voice

- Professional, production-grade presentation suitable for an official exhibition.
- Quality bar: "beautiful, not cookie cutter" — avoid generic templates; aim for polished, distinctive UI.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons.
- Path alias `@/` → `src/` for imports (no deep relative paths).
- Admin panel pattern: tabbed/sectioned management panels (e.g., PartnerLogosPanel, SecurityPanel) for CRUD and security operations.
- Admin dashboard: left sidebar with tabs including "Security" tab containing password-change form and sign-out button.
- Public partner display: logo wall grid.
- Avoid installing extra UI/theme/icon packages beyond template defaults unless explicitly requested.

## Decisions, constraints & rationale

- Backend: Supabase (database tables, RLS policies, storage buckets, Auth).
- Partner logos feature fully implemented end-to-end: DB table + public storage bucket + admin panel CRUD + public page render.
- Admin credentials configured: `info@kfe.co.ke` / `1234.Asdf` (Supabase Auth user ID `32e57b72-4503-40ab-a8f9-2b371cc12e82`, linked to `site_admins` table).
- SecurityPanel implemented: authenticated admins can change password and sign out from dashboard.
- Build verified passing; no diagnostics errors; security advisor reports zero findings on schema/RLS/storage.
- No additional npm packages introduced; staying within template defaults.

## Open questions & assumptions

- PartnerLogosPanel, partner_logos migration, and admin credentials setup all complete; no outstanding unfinished work.
- Next feature/change not yet specified by user.
- Assumes existing Supabase project is the single source of truth for DB schema, migrations, and auth users.
- Password-change flow relies on Supabase Auth; assumes admin session remains valid after password update (may require re-authentication).