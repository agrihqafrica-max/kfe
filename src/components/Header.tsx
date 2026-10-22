import { useEffect, useRef, useState } from 'react';
import { Mail, Menu, MessageCircle, X, ChevronDown } from 'lucide-react';
import { Link, useRoute, navigate } from '@/components/Router';
import { Logo } from '@/components/Logo';
import { ExhibitionHologram } from '@/components/ExhibitionHologram';
import { NAV_LINKS } from '@/lib/navigation';
import { getSocialProfiles, useSiteProfile } from '@/lib/siteProfile';
import { useScrolled } from '@/lib/useScrolled';

export function Header() {
  const profile = useSiteProfile();
  const socialProfiles = getSocialProfiles(profile);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const route = useRoute();
  const scrolled = useScrolled(12);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [route.path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (path: string) => route.path === path || (path !== '/' && route.path.startsWith(path));

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-forest-100/60 bg-ivory/95 shadow-sm backdrop-blur-md' : 'bg-forest-800 text-white'}`}>
        <div className="border-b border-white/10 bg-forest-800 text-ivory/75">
          <div className="container-content flex min-h-10 items-center justify-between gap-4 py-2 text-[11px] sm:text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold-300">
                <Mail className="h-3.5 w-3.5 text-gold-300" />
                <span className="hidden sm:inline">{profile.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
              <a href={profile.whatsapp_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold-300">
                <MessageCircle className="h-3.5 w-3.5 text-gold-300" />
                <span>{profile.phone}</span>
              </a>
            </div>
            <ExhibitionHologram />
            <div className="flex shrink-0 items-center gap-1" aria-label="Social media">
              {socialProfiles.map(({ label, icon: Icon, url }) => url ? (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="flex h-6 w-6 items-center justify-center rounded text-ivory/70 transition-colors hover:bg-white/10 hover:text-gold-300 focus-visible:ring-2 focus-visible:ring-gold-300">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span key={label} title={`${label} profile URL pending`} aria-label={`${label} profile URL pending`} className="flex h-6 w-6 items-center justify-center rounded text-ivory/35">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={`container-content ${scrolled ? 'text-dark-text' : 'text-white'}`}>
          <div className="flex min-h-[72px] items-center justify-between gap-4 lg:min-h-[78px]">
            <div className="shrink-0 p-1">
              <Logo variant={scrolled ? 'dark' : 'light'} />
            </div>

            <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => {
                    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
                    if (link.children) setOpenDropdown(link.path);
                  }}
                  onMouseLeave={() => {
                    if (link.children) closeTimeout.current = window.setTimeout(() => setOpenDropdown(null), 150);
                  }}
                >
                  <Link to={link.path} className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-[12px] font-semibold transition-colors ${isActive(link.path) ? (scrolled ? 'bg-forest-50 text-forest-700' : 'bg-white/10 text-gold-300') : (scrolled ? 'text-dark-text/80 hover:text-forest-700' : 'text-white/85 hover:text-gold-300')}`}>
                    {link.label}
                    {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {link.children && openDropdown === link.path && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="w-80 overflow-hidden rounded-xl border border-forest-100/70 bg-white shadow-xl shadow-forest-900/10 animate-scale-in origin-top-left">
                        <div className="grid gap-0.5 p-2">
                          {link.children.map((child) => (
                            <Link key={child.path} to={child.path} className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-forest-50">
                              <span className="block text-sm font-semibold text-dark-text">{child.label}</span>
                              {child.description && <span className="mt-0.5 block text-xs text-muted-text">{child.description}</span>}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <button onClick={() => navigate('/get-involved', { openRegistration: false })} className="hidden shrink-0 rounded-lg bg-gold-300 px-4 py-2.5 text-sm font-bold text-forest-800 shadow-sm transition-all hover:bg-gold-200 hover:shadow-md xl:block">
              Get Involved
            </button>
            <button className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg xl:hidden ${scrolled ? 'text-forest-700 hover:bg-forest-50' : 'text-white hover:bg-white/10'}`} onClick={() => setMobileOpen((v) => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && <div className="fixed inset-0 z-40 bg-forest-900/40 backdrop-blur-sm xl:hidden" onClick={() => setMobileOpen(false)} aria-hidden="true" />}
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-ivory shadow-2xl transition-transform duration-300 xl:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`} aria-hidden={!mobileOpen}>
        <div className="flex h-16 items-center justify-between border-b border-forest-100/60 px-5">
          <Logo />
          <button className="flex h-10 w-10 items-center justify-center rounded-lg text-forest-700 hover:bg-forest-50" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X className="h-6 w-6" /></button>
        </div>
        <div className="border-b border-forest-100/60 px-5 py-3 text-xs text-muted-text">
          <a href={`mailto:${profile.email}`} className="mr-3 inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-forest-600" /> {profile.email}</a>
          <a href={profile.whatsapp_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5 text-forest-600" /> {profile.phone}</a>
        </div>
        <nav className="px-4 py-4" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <div key={link.path} className="mb-1">
              <Link to={link.path} className={`block rounded-lg px-4 py-3 text-[15px] font-semibold transition-colors ${isActive(link.path) ? 'bg-forest-50 text-forest-700' : 'text-dark-text hover:bg-forest-50/60'}`}>{link.label}</Link>
              {link.children && <div className="ml-3 mt-1 border-l border-forest-100 pl-3">{link.children.map((child) => <Link key={child.path} to={child.path} className="block rounded-lg px-3 py-2 text-[13px] font-medium text-muted-text hover:bg-forest-50/60 hover:text-forest-700">{child.label}</Link>)}</div>}
            </div>
          ))}
          <button onClick={() => { setMobileOpen(false); navigate('/get-involved', { openRegistration: false }); }} className="btn-gold mt-4 w-full">Get Involved</button>
        </nav>
      </div>
    </>
  );
}
