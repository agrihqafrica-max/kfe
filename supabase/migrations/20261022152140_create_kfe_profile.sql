/*
# Create KFE organisation profile

1. Purpose
- Creates one backend-managed profile record for Kenyan Farmers & Exhibition (KFE).
- Stores the organisation identity, about copy, vision, mission, contact details, logo path, and social media URLs.

2. New table
- `site_profile`
- `id`: stable UUID primary key.
- `name`, `short_name`: public organisation names.
- `tagline`: public strapline.
- `about`, `vision`, `mission`: public profile content.
- `email`, `phone`, `location`, `whatsapp_url`: public contact details.
- `logo_url`: public logo image path or URL.
- `facebook_url`, `instagram_url`, `linkedin_url`, `x_url`, `youtube_url`, `tiktok_url`: optional social profile URLs.
- `updated_at`: last update timestamp.

3. Security
- Enables RLS on `site_profile`.
- Allows anonymous and authenticated visitors to read the public profile.
- Allows authenticated administrators to insert, update, and delete profile rows, matching the existing admin sign-in flow.
- Grants only the verbs needed by each role.

4. Important notes
- The table is seeded with the current KFE contact number `0700000000` and placeholder social links set to NULL.
- The profile is intentionally single-tenant; the application uses the first row.
*/

CREATE TABLE IF NOT EXISTS site_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Kenyan Farmers & Exhibition',
  short_name text NOT NULL DEFAULT 'KFE',
  tagline text NOT NULL DEFAULT 'Empowering the Nation’s Farmer',
  about text NOT NULL DEFAULT 'Kenyan Farmers & Exhibition connects farmers, exhibitors, young entrepreneurs, buyers, experts and institutions around practical agricultural and livestock opportunities.',
  vision text NOT NULL DEFAULT 'A thriving agricultural sector where every farmer can access knowledge, opportunity, markets and practical support to grow.',
  mission text NOT NULL DEFAULT 'To convene useful exhibitions, connect the agricultural ecosystem and follow progress beyond the event day.',
  email text NOT NULL DEFAULT 'info@kenyanfarmersexhibition.org',
  phone text NOT NULL DEFAULT '0700000000',
  location text NOT NULL DEFAULT 'Embu Town, Embu County, Kenya',
  whatsapp_url text NOT NULL DEFAULT 'https://wa.me/254700000000',
  logo_url text NOT NULL DEFAULT '/images/KFE_logo.jpeg',
  facebook_url text,
  instagram_url text,
  linkedin_url text,
  x_url text,
  youtube_url text,
  tiktok_url text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_profile ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON site_profile TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON site_profile TO authenticated;

DROP POLICY IF EXISTS "public_read_site_profile" ON site_profile;
CREATE POLICY "public_read_site_profile" ON site_profile FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_site_profile" ON site_profile;
CREATE POLICY "admin_insert_site_profile" ON site_profile FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_site_profile" ON site_profile;
CREATE POLICY "admin_update_site_profile" ON site_profile FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_site_profile" ON site_profile;
CREATE POLICY "admin_delete_site_profile" ON site_profile FOR DELETE TO authenticated USING (true);

INSERT INTO site_profile (id)
SELECT gen_random_uuid()
WHERE NOT EXISTS (SELECT 1 FROM site_profile);
