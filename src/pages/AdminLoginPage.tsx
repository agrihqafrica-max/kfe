import { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/lib/useAuth';
import { navigate } from '@/components/Router';
import { BRAND } from '@/lib/brand';

export function AdminLoginPage() {
  const { signIn, user, loading, isAdmin, adminCheckLoading, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading || (user && adminCheckLoading)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-forest-200 border-t-forest-600" />
      </div>
    );
  }

  if (user && isAdmin) {
    navigate('/admin');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error: err } = await signIn(email.trim(), password);
    setBusy(false);
    if (err) {
      setError(err);
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest-900 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-300/10 ring-1 ring-gold-300/30">
            <ShieldCheck className="h-7 w-7 text-gold-300" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white">{BRAND.name}</h1>
          <p className="mt-1 text-sm text-ivory/60">Admin Portal</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl sm:p-8">
          {user && !isAdmin && !adminCheckLoading && (
            <p className="mb-4 rounded-lg bg-red-500/15 px-4 py-2.5 text-sm text-red-300">
              This signed-in account is not authorised for the KFE admin area. Sign out and use an approved administrator account.
              <button type="button" onClick={() => void signOut()} className="ml-1 underline">Sign out</button>
            </p>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ivory/60">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-ivory/30 focus:border-gold-300/50 focus:outline-none focus:ring-1 focus:ring-gold-300/30"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ivory/60">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/40" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-ivory/30 focus:border-gold-300/50 focus:outline-none focus:ring-1 focus:ring-gold-300/30"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-500/15 px-4 py-2.5 text-sm text-red-300">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-300 px-5 py-3 text-sm font-bold text-forest-900 transition-transform hover:scale-[1.02] disabled:opacity-50"
            >
              {busy ? 'Please wait…' : 'Sign In'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-ivory/40">
          Restricted area. Authorised administrators only.
        </p>
      </div>
    </div>
  );
}
