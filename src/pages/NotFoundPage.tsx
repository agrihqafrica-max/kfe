import { ArrowLeft, Home } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section } from '@/components/Section';

export function NotFoundPage() {
  return (
    <Section className="bg-ivory">
      <div className="mx-auto max-w-md py-12 text-center">
        <p className="font-display text-7xl font-extrabold text-forest-100">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-dark-text">Page not found</h1>
        <p className="mt-3 text-muted-text">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={() => navigate('/')} className="btn-primary">
            <Home className="h-4 w-4" /> Back to home
          </button>
          <button onClick={() => navigate('/programmes')} className="btn-outline">
            <ArrowLeft className="h-4 w-4" /> View programmes
          </button>
        </div>
      </div>
    </Section>
  );
}
