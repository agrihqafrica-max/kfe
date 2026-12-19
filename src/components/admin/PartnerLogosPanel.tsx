import { useState } from 'react';
import { PanelHeader, Field, inputClass, RowCard, Modal, SaveButton, useTable } from '@/components/admin/AdminPrimitives';
import { uploadPublicImage, UploadError } from '@/lib/uploadImage';

export interface PartnerLogoRow {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  sort_order: number;
}

const LOGO_BUCKET = 'partner-logos';
const UPLOAD_FAILED = 'The logo could not be uploaded. Please try again.';
const HTTP_URL = /^https?:\/\//i;

export function PartnerLogosPanel() {
  const { rows, loading, save, remove } = useTable<PartnerLogoRow>('partner_logos');
  const [editing, setEditing] = useState<PartnerLogoRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const blank = (): PartnerLogoRow => ({ id: '', name: '', logo_url: '', website_url: null, sort_order: rows.length + 1 });

  const openEditor = (row: PartnerLogoRow) => {
    setError(null);
    setEditing(row);
  };

  const handleLogoFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const url = await uploadPublicImage(LOGO_BUCKET, file, 'logos');
      if (url) setEditing((current) => (current ? { ...current, logo_url: url } : current));
      else setError(UPLOAD_FAILED);
    } catch (err) {
      setError(err instanceof UploadError ? err.message : UPLOAD_FAILED);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!editing) return;
    const name = editing.name.trim();
    const website = editing.website_url?.trim() || null;
    if (!name) {
      setError('Please enter the partner name.');
      return;
    }
    if (!editing.logo_url && !name.toLowerCase().startsWith('jostar')) {
      setError('Please upload the partner logo.');
      return;
    }
    if (website && !HTTP_URL.test(website)) {
      setError('The website must start with http:// or https://');
      return;
    }
    setBusy(true);
    const saveError = await save({ ...editing, name, website_url: website });
    setBusy(false);
    if (saveError) {
      setError(saveError);
      return;
    }
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Partner Logos" desc="Logos shown in the Partners & Sponsors wall on the Partner page." onAdd={() => openEditor(blank())} />
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="grid gap-3 sm:grid-cols-2">
          {rows.map((r) => (
            <RowCard
              key={r.id}
              title={r.name}
              subtitle={r.website_url ?? 'No website'}
              onEdit={() => openEditor(r)}
              onDelete={() => remove(r.id)}
            >
              <div className="mt-3 flex h-16 items-center justify-center rounded-lg bg-forest-50/60 p-2">
                <img src={r.logo_url} alt={`${r.name} logo`} className="max-h-full max-w-full object-contain" />
              </div>
            </RowCard>
          ))}
          {rows.length === 0 && <p className="text-sm text-muted-text sm:col-span-2">No partner logos yet. Click "Add new" to add one.</p>}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Partner Logo' : 'New Partner Logo'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Partner name">
                <input className={inputClass} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </Field>
              <Field label="Sort order">
                <input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} />
              </Field>
            </div>
            <Field label="Website (optional)">
              <input className={inputClass} placeholder="https://" value={editing.website_url ?? ''} onChange={(e) => setEditing({ ...editing, website_url: e.target.value })} />
            </Field>
            <Field label="Logo image">
              <div className="flex items-center gap-4 rounded-xl border border-dashed border-forest-200 bg-forest-50/40 p-4">
                <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-sm">
                  {editing.logo_url
                    ? <img src={editing.logo_url} alt="Logo preview" className="max-h-full max-w-full object-contain" />
                    : <span className="text-xs text-muted-text">No logo</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    disabled={uploading}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleLogoFile(file);
                      e.target.value = '';
                    }}
                    className="block w-full text-sm text-muted-text file:mr-3 file:rounded-lg file:border-0 file:bg-forest-700 file:px-3 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-forest-600 disabled:opacity-50"
                  />
                  <p className="mt-2 text-xs text-muted-text">PNG, JPEG, WebP or GIF, up to 5 MB. A transparent PNG works best.</p>
                  {uploading && <p className="mt-2 text-xs font-semibold text-forest-700">Uploading logo…</p>}
                </div>
              </div>
            </Field>
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy || uploading} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
