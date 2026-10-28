/*
# Partner logos table and logo storage

## 1. Purpose
Stores the partner organisations shown in the "Partners & Sponsors" logo wall on the
Partner With Us page, together with their logo images. Administrators manage the
list from the admin dashboard.

## 2. New table: partner_logos
- id (uuid, primary key)
- name (text, required): organisation name shown under the logo
- logo_url (text, required): public address of the logo image in storage
- website_url (text, optional): link to the organisation's website
- sort_order (int): display order on the page
- created_at (timestamptz)

## 3. New storage bucket: partner-logos
- Public read so logos load on the website.
- Only administrators can upload, replace or delete logo files.

## 4. Security
- Row level security enabled on partner_logos.
- Anyone (anon and signed-in users) can read partner logos.
- Only administrators (members of site_admins) can insert, update or delete logos.
- Storage policies follow the same administrator-only write rule.

## 5. Important notes
- Existing partner category content (the partners table) is not changed.
- Migration is idempotent and safe to re-run.
*/

CREATE TABLE IF NOT EXISTS partner_logos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo_url text NOT NULL,
  website_url text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE partner_logos ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON partner_logos TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON partner_logos TO authenticated;

DROP POLICY IF EXISTS "public_read_partner_logos" ON partner_logos;
CREATE POLICY "public_read_partner_logos" ON partner_logos FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_partner_logos" ON partner_logos;
CREATE POLICY "admin_insert_partner_logos" ON partner_logos FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_partner_logos" ON partner_logos;
CREATE POLICY "admin_update_partner_logos" ON partner_logos FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_partner_logos" ON partner_logos;
CREATE POLICY "admin_delete_partner_logos" ON partner_logos FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

INSERT INTO storage.buckets (id, name, public)
VALUES ('partner-logos', 'partner-logos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_read_partner_logos_files" ON storage.objects;
CREATE POLICY "public_read_partner_logos_files" ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'partner-logos');

DROP POLICY IF EXISTS "admin_upload_partner_logos_files" ON storage.objects;
CREATE POLICY "admin_upload_partner_logos_files" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'partner-logos' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_partner_logos_files" ON storage.objects;
CREATE POLICY "admin_update_partner_logos_files" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'partner-logos' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()))
  WITH CHECK (bucket_id = 'partner-logos' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_partner_logos_files" ON storage.objects;
CREATE POLICY "admin_delete_partner_logos_files" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'partner-logos' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
