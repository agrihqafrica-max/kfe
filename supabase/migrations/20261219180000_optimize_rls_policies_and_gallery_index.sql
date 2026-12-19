-- Keep existing authorization semantics while avoiding per-row auth.uid() evaluation.
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT schemaname, tablename, policyname, qual, with_check
    FROM pg_policies
    WHERE schemaname = 'public'
      AND (
        coalesce(qual, '') ~* 'auth[.]uid[(][)]'
        OR coalesce(with_check, '') ~* 'auth[.]uid[(][)]'
      )
  LOOP
    IF pol.qual IS NOT NULL THEN
      EXECUTE format(
        'ALTER POLICY %I ON %I.%I USING (%s)',
        pol.policyname, pol.schemaname, pol.tablename,
        regexp_replace(pol.qual, 'auth[.]uid[(][)]', '(select auth.uid())', 'gi')
      );
    END IF;
    IF pol.with_check IS NOT NULL THEN
      EXECUTE format(
        'ALTER POLICY %I ON %I.%I WITH CHECK (%s)',
        pol.policyname, pol.schemaname, pol.tablename,
        regexp_replace(pol.with_check, 'auth[.]uid[(][)]', '(select auth.uid())', 'gi')
      );
    END IF;
  END LOOP;
END $$;

CREATE INDEX IF NOT EXISTS event_gallery_event_id_idx
  ON public.event_gallery (event_id);
