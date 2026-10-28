import { supabase } from '@/lib/supabase';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export class UploadError extends Error {}

export async function uploadPublicImage(bucket: string, file: File, folder: string): Promise<string | null> {
  if (!supabase) return null;

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new UploadError('Please upload a JPEG, PNG, WebP or GIF image.');
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new UploadError('Image must be 5 MB or smaller.');
  }

  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(fileName, file, { contentType: file.type, upsert: false });

  if (error) return null;

  const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
  return data.publicUrl;
}
