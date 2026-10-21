import { lazy, Suspense, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { useRoute } from '@/components/Router';
import { HomePage } from '@/pages/HomePage';

const ProgrammesIndexPage = lazy(() => import('@/pages/ProgrammesIndexPage').then((m) => ({ default: m.ProgrammesIndexPage })));
const ProgrammePage = lazy(() => import('@/pages/ProgrammePage').then((m) => ({ default: m.ProgrammePage })));
const LivestockSystemsIndexPage = lazy(() => import('@/pages/LivestockSystemsIndexPage').then((m) => ({ default: m.LivestockSystemsIndexPage })));
const LivestockSystemPage = lazy(() => import('@/pages/LivestockSystemPage').then((m) => ({ default: m.LivestockSystemPage })));
const YouthEnterprisePage = lazy(() => import('@/pages/YouthEnterprisePage').then((m) => ({ default: m.YouthEnterprisePage })));
const EventsPage = lazy(() => import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const ResultsPage = lazy(() => import('@/pages/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const PartnerPage = lazy(() => import('@/pages/PartnerPage').then((m) => ({ default: m.PartnerPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const GetInvolvedPage = lazy(() => import('@/pages/GetInvolvedPage').then((m) => ({ default: m.GetInvolvedPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-forest-200 border-t-forest-600" aria-label="Loading" />
    </div>
  );
}

function renderPage(path: string) {
  if (path === '/') return <HomePage />;

  if (path === '/programmes') return <ProgrammesIndexPage />;
  if (path.startsWith('/programmes/')) return <ProgrammePage slug={path.split('/')[2]} />;

  if (path === '/livestock-systems') return <LivestockSystemsIndexPage />;
  if (path.startsWith('/livestock-systems/')) return <LivestockSystemPage slug={path.split('/')[2]} />;

  if (path === '/youth-enterprise') return <YouthEnterprisePage />;
  if (path === '/events') return <EventsPage />;
  if (path === '/results') return <ResultsPage />;
  if (path === '/partner') return <PartnerPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/get-involved') return <GetInvolvedPage />;

  return <NotFoundPage />;
}

function App() {
  const route = useRoute();

  useEffect(() => {
    document.title = pageTitle(route.path);
  }, [route.path]);

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>{renderPage(route.path)}</Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function pageTitle(path: string): string {
  const map: Record<string, string> = {
    '/': 'Kenyan Farmers Exhibition | Beyond the Exhibition. Into Real Livestock Progress.',
    '/programmes': 'Five Programmes | Kenyan Farmers Exhibition',
    '/livestock-systems': 'Livestock Systems | Kenyan Farmers Exhibition',
    '/youth-enterprise': 'Youth Livestock Enterprise Launchpad | Kenyan Farmers Exhibition',
    '/events': 'Events & County Programmes | Kenyan Farmers Exhibition',
    '/results': 'Results & Evidence | Kenyan Farmers Exhibition',
    '/partner': 'Partner With Us | Kenyan Farmers Exhibition',
    '/contact': 'Contact | Kenyan Farmers Exhibition',
    '/get-involved': 'Get Involved | Kenyan Farmers Exhibition',
  };
  return map[path] ?? 'Kenyan Farmers Exhibition';
}

export default App;
