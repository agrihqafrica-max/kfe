import { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/lib/useAuth';
import { navigate } from '@/components/Router';
import { BRAND } from '@/lib/brand';

export function AdminLoginPage() {
  const { signIn, signUp, user, loading } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-forest-200 border-t-forest-600" />
      </div>
    );
  }

  if (user) {
    navigate('/admin');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const fn = mode === 'signin' ? signIn : signUp;
    const { error: err } = await fn(email.trim(), password);
    setBusy(false);
    if (err) {
      setError(err);
    } else if (mode === 'signup') {
      setError('Account created. You are now signed in.');
      setTimeout(() => navigate('/admin'), 500);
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
          <div className="mb-6 flex gap-2 rounded-xl bg-white/5 p-1">
            <button
              onClick={() => { setMode('signin'); setError(null); }}
              className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${mode === 'signin' ? 'bg-gold-300 text-forest-900' : 'text-ivory/70 hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setError(null); }}
              className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${mode === 'signup' ? 'bg-gold-300 text-forest-900' : 'text-ivory/70 hover:text-white'}`}
            >
              Create Account
            </button>
          </div>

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
              <p className={`rounded-lg px-4 py-2.5 text-sm ${error.includes('Account created') ? 'bg-green-500/15 text-green-300' : 'bg-red-500/15 text-red-300'}`}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-300 px-5 py-3 text-sm font-bold text-forest-900 transition-transform hover:scale-[1.02] disabled:opacity-50"
            >
              {busy ? 'Please wait…' : (mode === 'signin' ? 'Sign In' : 'Create Account')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-ivory/40">
          {mode === 'signin' ? 'Need an admin account? Switch to Create Account.' : 'Already have an account? Switch to Sign In.'}
        </p>
      </div>
    </div>
  );
}
