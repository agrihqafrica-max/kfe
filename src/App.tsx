import { lazy, Suspense, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { RegistrationPanel } from '@/components/RegistrationPanel';
import { useRoute } from '@/components/Router';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { BRAND } from '@/lib/brand';

const ProgrammesIndexPage = lazy(() => import('@/pages/ProgrammesIndexPage').then((m) => ({ default: m.ProgrammesIndexPage })));
const ProgrammePage = lazy(() => import('@/pages/ProgrammePage').then((m) => ({ default: m.ProgrammePage })));
const LivestockSystemsIndexPage = lazy(() => import('@/pages/LivestockSystemsIndexPage').then((m) => ({ default: m.LivestockSystemsIndexPage })));
const LivestockSystemPage = lazy(() => import('@/pages/LivestockSystemPage').then((m) => ({ default: m.LivestockSystemPage })));
const YouthEnterprisePage = lazy(() => import('@/pages/YouthEnterprisePage').then((m) => ({ default: m.YouthEnterprisePage })));
const EventsPage = lazy(() => import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('@/pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage })));
const GalleryPage = lazy(() => import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const ResultsPage = lazy(() => import('@/pages/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const PartnerPage = lazy(() => import('@/pages/PartnerPage').then((m) => ({ default: m.PartnerPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const GetInvolvedPage = lazy(() => import('@/pages/GetInvolvedPage').then((m) => ({ default: m.GetInvolvedPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const AdminLoginPage = lazy(() => import('@/pages/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminPage = lazy(() => import('@/pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function PageLoader() {
  return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-forest-200 border-t-forest-600" aria-label="Loading" /></div>;
}

function renderPage(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/programmes') return <ProgrammesIndexPage />;
  if (path.startsWith('/programmes/')) return <ProgrammePage slug={path.split('/')[2]} />;
  if (path === '/livestock-systems') return <LivestockSystemsIndexPage />;
  if (path.startsWith('/livestock-systems/')) return <LivestockSystemPage slug={path.split('/')[2]} />;
  if (path === '/youth-enterprise') return <YouthEnterprisePage />;
  if (path === '/events') return <EventsPage />;
  if (path === '/gallery') return <GalleryPage />;
  if (path.startsWith('/events/')) return <EventDetailPage slug={path.split('/')[2]} />;
  if (path === '/results') return <ResultsPage />;
  if (path === '/partner') return <PartnerPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/get-involved') return <GetInvolvedPage />;
  if (path === '/admin/login') return <AdminLoginPage />;
  if (path === '/admin') return <AdminPage />;
  return <NotFoundPage />;
}

function App() {
  const route = useRoute();
  useEffect(() => { document.title = pageTitle(route.path); }, [route.path]);
  return <div className="flex min-h-screen flex-col bg-ivory"><Header /><main className="flex-1"><Suspense fallback={<PageLoader />}>{renderPage(route.path)}</Suspense></main><Footer /><ScrollToTop /><RegistrationPanel /></div>;
}

function pageTitle(path: string): string {
  const map: Record<string, string> = {
    '/': `${BRAND.name} | Beyond the Exhibition. Into Real Livestock Progress.`,
    '/about': `About KFE | ${BRAND.name}`,
    '/programmes': `Programmes | ${BRAND.name}`,
    '/livestock-systems': `Livestock Systems | ${BRAND.name}`,
    '/youth-enterprise': `Youth Livestock Enterprise Launchpad | ${BRAND.name}`,
    '/events': `Events & County Programmes | ${BRAND.name}`,
    '/gallery': `Event Gallery & Media | ${BRAND.name}`,
    '/results': `Results & Evidence | ${BRAND.name}`,
    '/partner': `Sponsors & Partners | ${BRAND.name}`,
    '/contact': `Contact | ${BRAND.name}`,
    '/get-involved': `Get Involved | ${BRAND.name}`,
    '/admin/login': `Admin Login | ${BRAND.name}`,
    '/admin': `Admin Dashboard | ${BRAND.name}`,
  };
  return map[path] ?? BRAND.name;
}
