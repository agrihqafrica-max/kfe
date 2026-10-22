/*
# Event Posters and Gallery

1. Purpose
   Adds poster image support to events and creates an event_gallery table
   for multiple gallery photos per event. Both use Supabase Storage.

2. Changes
   - ALTER events: ADD poster_url text column
   - NEW table event_gallery (id, event_id, image_url, caption, sort_order)

3. Security
   - RLS enabled on event_gallery
   - Public read (anon + authenticated), admin write (authenticated only)
   - Storage bucket "event-images" created with public read, admin write
*/

-- Add poster_url to events
ALTER TABLE events ADD COLUMN IF NOT EXISTS poster_url text;

-- Event gallery table
CREATE TABLE IF NOT EXISTS event_gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  caption text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE event_gallery ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON event_gallery TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON event_gallery TO authenticated;

DROP POLICY IF EXISTS "public_read_event_gallery" ON event_gallery;
CREATE POLICY "public_read_event_gallery" ON event_gallery FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_event_gallery" ON event_gallery;
CREATE POLICY "auth_insert_event_gallery" ON event_gallery FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_event_gallery" ON event_gallery;
CREATE POLICY "auth_update_event_gallery" ON event_gallery FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_event_gallery" ON event_gallery;
CREATE POLICY "auth_delete_event_gallery" ON event_gallery FOR DELETE TO authenticated USING (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON event_gallery TO service_role;

-- Storage bucket for event images (public read)
INSERT INTO storage.buckets (id, name, public)
VALUES ('event-images', 'event-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: public read, authenticated write
DROP POLICY IF EXISTS "public_read_event_images" ON storage.objects;
CREATE POLICY "public_read_event_images" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'event-images');

DROP POLICY IF EXISTS "auth_upload_event_images" ON storage.objects;
CREATE POLICY "auth_upload_event_images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'event-images');

DROP POLICY IF EXISTS "auth_update_event_images" ON storage.objects;
CREATE POLICY "auth_update_event_images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'event-images') WITH CHECK (bucket_id = 'event-images');

DROP POLICY IF EXISTS "auth_delete_event_images" ON storage.objects;
CREATE POLICY "auth_delete_event_images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'event-images');
