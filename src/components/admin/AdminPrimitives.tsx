import { useCallback, useEffect, useState } from 'react';
import { Edit3, Plus, Save, Trash2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export function useTable<T>(table: string) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setError('The database is not configured.');
      setRows([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: loadError } = await supabase.from(table).select('*').order('sort_order', { ascending: true });
    if (loadError) {
      setError(loadError.message);
    } else {
      setError(null);
      setRows((data ?? []) as T[]);
    }
    setLoading(false);
  }, [table]);

  useEffect(() => { void load(); }, [load]);

  const save = useCallback(async (row: Partial<T> & { id?: string }): Promise<string | null> => {
    if (!supabase) {
      const message = 'The database is not connected.';
      setError(message);
      return message;
    }
    const { id, ...fields } = row;
    const { error: saveError } = id
      ? await supabase.from(table).update(fields).eq('id', id)
      : await supabase.from(table).insert(fields);
    if (saveError) {
      setError(saveError.message);
      return saveError.message;
    }
    await load();
    return null;
  }, [table, load]);

  const remove = useCallback(async (id: string) => {
    if (!supabase) {
      setError('The database is not connected.');
      return;
    }
    const { error: removeError } = await supabase.from(table).delete().eq('id', id);
    if (removeError) {
      setError(removeError.message);
      return;
    }
    await load();
  }, [table, load]);

  return { rows, loading, error, save, remove, reload: load };
}

export function PanelHeader({ title, desc, onAdd }: { title: string; desc: string; onAdd?: () => void }) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-dark-text">{title}</h1>
        <p className="mt-1 text-sm text-muted-text">{desc}</p>
      </div>
      {onAdd && (
        <button onClick={onAdd} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-forest-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-forest-600">
          <Plus className="h-4 w-4" /> Add new
        </button>
      )}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-text">{label}</label>
      {children}
    </div>
  );
}

export const inputClass = 'w-full rounded-lg border border-forest-200 bg-white px-3 py-2 text-sm text-dark-text focus:border-forest-500 focus:outline-none focus:ring-1 focus:ring-forest-400';
export const textareaClass = inputClass + ' min-h-[80px] resize-y';

export function RowCard({ title, subtitle, onEdit, onDelete, children }: {
  title: string; subtitle?: string; onEdit: () => void; onDelete: () => void; children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-forest-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold text-dark-text">{title}</p>
          {subtitle && <p className="mt-0.5 truncate text-sm text-muted-text">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 gap-1">
          <button onClick={onEdit} className="rounded-lg p-2 text-forest-600 hover:bg-forest-50"><Edit3 className="h-4 w-4" /></button>
          <button onClick={onDelete} className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 pt-10" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-forest-100 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-dark-text">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted-text hover:bg-forest-50"><X className="h-5 w-5" /></button>
        </div>
        <div className="max-h-[calc(100vh-12rem)] overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

export function SaveButton({ onClick, busy }: { onClick: () => void; busy?: boolean }) {
  return (
    <button onClick={onClick} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-forest-600 disabled:opacity-50">
      <Save className="h-4 w-4" /> {busy ? 'Saving…' : 'Save'}
    </button>
  );
}
