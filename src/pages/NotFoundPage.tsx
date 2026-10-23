import { ArrowLeft, Home, Compass } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Reveal } from '@/components/Section';

export function NotFoundPage() {
  return (
    <section className="relative flex min-h-[calc(100vh-112px)] items-center justify-center overflow-hidden bg-forest-800 py-16">
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-forest-600/30 blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-gold-300/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(230,185,67,0.08),transparent_60%)]" />
      </div>

      <div className="container-content relative">
        <Reveal>
          <div className="mx-auto max-w-lg text-center">
            <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-gold-300/30" style={{ animationDuration: '12s' }} />
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-300/20 bg-forest-700/80 backdrop-blur-sm">
                <Compass className="h-9 w-9 text-gold-300" />
              </div>
            </div>

            <p className="mt-8 font-display text-[5rem] font-extrabold leading-none text-gold-300 sm:text-[7rem]">
              404
            </p>

            <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl text-balance">
              You've wandered off the farm.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/65 text-pretty">
              The page you are looking for doesn't exist or may have moved. Let's get you back to where the livestock are.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button onClick={() => navigate('/')} className="btn-gold">
                <Home className="h-4 w-4" /> Back to home
              </button>
              <button onClick={() => navigate('/programmes')} className="btn-outline-light">
                <ArrowLeft className="h-4 w-4" /> View programmes
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
