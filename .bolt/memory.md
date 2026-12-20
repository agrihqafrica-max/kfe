# Project memory

## Product intent & audience

- Kenyan Farmers Exhibition (FKE/KFE) website — official event/exhibition platform.
- Audiences: public visitors (farmers), partners/sponsors, and admins managing content.
- Post-event lifecycle: event records track Upcoming vs Completed (Past Events), with detail pages, photo galleries, YouTube video, highlights, and social sharing.
- Client-supplied verified content only — do not invent event outcomes, speakers, attendance figures, or achievements.
- Pages include: home, about, programmes, results, events, event detail, partner, contact, youth, livestock, get-involved.

## Brand personality & voice

- Professional, production-grade, distinctive ("not cookie cutter") — quality bar per `.bolt/prompt` global instructions.
- Preserve existing KFE branding, design language, and navigation; no rebuilds.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; `@/` path alias (per `.bolt/prompt`).
- Gold accent used in some section styling (gold eyebrow variants existed).
- Design decision (recent): removed all small uppercase "eyebrow" section labels site-wide (e.g. "The event day", "Past events", "What happened", "Secure enquiry", "How It Works") across all pages, shared section components, and their styling definitions. Section headings stand alone. Prefer this label-free pattern going forward.
- Events page: timeline-style listing; graceful empty/loading states; splits Upcoming vs Past with "Completed" badges.
- Event detail pattern: hero (date/time/venue), "What happened" recap, highlights list, photo gallery with captions + full-size lightbox, YouTube embed with thumbnail and click-to-play, sticky social sharing bar (WhatsApp, Facebook, X, LinkedIn, copy link).
- Responsive image layouts for desktop and mobile.
- Admin dashboard: left-sidebar tabbed panels (Events, gallery uploads, form reviews, Security with password change/sign-out).

## Decisions, constraints & rationale

- Backend: Supabase (DB, RLS, storage, Auth) — single source of truth; never replace existing DB infrastructure or auth.
- Admin auth: Supabase Auth user linked to `site_admins` table (login email on record: `info@kfe.co.ke`); password managed via SecurityPanel — no credentials stored in memory or code.
- Tables: `events` (extended via additive migration: description, summary, highlights, YouTube link, web address/slug, published flag) and `event_gallery`; RLS = public read, admin-only write. Storage bucket public-read/admin-write; files in storage with URLs in DB — never blobs in records.
- FKE 2026 event record created (18 Dec 2026, status Completed) with content fields empty pending verified client content.
- Gallery photos uploaded via admin (≤5 MB each) render automatically in the public gallery.
- Verified pattern: reuse/extend existing features over duplicates; additive migrations only; preserve all data and policies.
- Workspace is not connected to a git repository; no git pull/push possible — Bolt auto-saves with Version History (clock icon) for restoring states. GitHub integration only via Bolt UI.

## Open questions & assumptions

- Awaiting client-supplied FKE 2026 content: summary, description, highlights, event photos, YouTube URL (paste in chat or add via admin).
- Assumes admin session remains valid after password change (may require re-auth).
- No outstanding technical issues; build passes cleanly after eyebrow label removal; existing pages unaffected.