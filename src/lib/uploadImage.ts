import { supabase } from '@/lib/supabase';

/**
 * Uploads an image file to the event-images storage bucket.
 * Returns the public URL of the uploaded file, or null on failure.
 */
export async function uploadEventImage(file: File, folder: string): Promise<string | null> {
  if (!supabase) return null;

  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from('event-images')
    .upload(fileName, file, { contentType: file.type, upsert: false });

  if (error) return null;

  const { data } = supabase.storage.from('event-images').getPublicUrl(fileName);
  return data.publicUrl;
}
