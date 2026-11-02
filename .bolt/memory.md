# Project memory

## Product intent & audience

- Kenyan Farmers Exhibition website — public-facing event/exhibition platform.
- Audiences: farmers (public visitors), partner organizations (sponsors/partners), and admin/staff managing content.
- Core features include exhibiting partners via a logo wall and partner management in an admin panel.

## Brand personality & voice

- Professional, production-grade presentation suitable for an official exhibition.
- Quality bar: "beautiful, not cookie cutter" — avoid generic templates; aim for polished, distinctive UI.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons.
- Path alias `@/` → `src/` for imports (no deep relative paths).
- Admin panel pattern: tabbed/sectioned management panels (e.g., PartnerLogosPanel) for CRUD with image uploads.
- Public partner display: logo wall grid (currently ~8 logos loaded).
- Avoid installing extra UI/theme/icon packages beyond the template defaults unless explicitly requested.

## Decisions, constraints & rationale

- Backend: Supabase (database tables, RLS policies, storage buckets).
- Partner logos feature fully implemented end-to-end: DB table + public storage bucket + admin panel CRUD + public page render.
- Build verified passing; no diagnostics errors; security advisor reports zero findings on schema/RLS/storage.
- No additional npm packages introduced; staying within template defaults.

## Open questions & assumptions

- Last stoppage point (PartnerLogosPanel + partner_logos migration) is complete; no outstanding unfinished work.
- Next feature/change not yet specified by user.
- Assumes existing Supabase project is the single source of truth for DB schema and migrations.