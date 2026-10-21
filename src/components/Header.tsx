import { useEffect, useState, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useRoute, navigate } from '@/components/Router';
import { Logo } from '@/components/Logo';
import { NAV_LINKS } from '@/lib/navigation';
import { useScrolled } from '@/lib/useScrolled';

export function Header() {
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

  const isActive = (path: string) =>
    route.path === path || (path !== '/' && route.path.startsWith(path));

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-forest-100/60 bg-ivory/95 backdrop-blur-md shadow-sm'
            : 'bg-ivory/80 backdrop-blur-sm'
        }`}
      >
        <div className="container-content">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
            <Logo />

            <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => {
                    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
                    if (link.children) setOpenDropdown(link.path);
                  }}
                  onMouseLeave={() => {
                    if (link.children) {
                      closeTimeout.current = window.setTimeout(() => setOpenDropdown(null), 150);
                    }
                  }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                      isActive(link.path)
                        ? 'text-forest-700'
                        : 'text-dark-text/80 hover:text-forest-700'
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>

                  {link.children && openDropdown === link.path && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="w-80 overflow-hidden rounded-xl border border-forest-100/70 bg-white shadow-xl shadow-forest-900/10 animate-scale-in origin-top-left">
                        <div className="grid gap-0.5 p-2">
                          {link.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-forest-50"
                            >
                              <span className="block text-sm font-semibold text-dark-text">
                                {child.label}
                              </span>
                              {child.description && (
                                <span className="mt-0.5 block text-xs text-muted-text">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden xl:block">
              <button
                onClick={() => navigate('/get-involved')}
                className="btn-gold"
              >
                Get Involved
              </button>
            </div>

            <button
              className="flex h-10 w-10 items-center justify-center rounded-lg text-forest-700 hover:bg-forest-50 xl:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-forest-900/40 backdrop-blur-sm xl:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-ivory shadow-2xl transition-transform duration-300 xl:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-16 items-center justify-between border-b border-forest-100/60 px-5">
          <Logo />
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-forest-700 hover:bg-forest-50"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="px-4 py-4" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <div key={link.path} className="mb-1">
              <Link
                to={link.path}
                className={`block rounded-lg px-4 py-3 text-[15px] font-semibold transition-colors ${
                  isActive(link.path) ? 'bg-forest-50 text-forest-700' : 'text-dark-text hover:bg-forest-50/60'
                }`}
              >
                {link.label}
              </Link>
              {link.children && (
                <div className="ml-3 mt-1 border-l border-forest-100 pl-3">
                  {link.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className="block rounded-lg px-3 py-2 text-[13px] font-medium text-muted-text hover:bg-forest-50/60 hover:text-forest-700"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-4 px-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate('/get-involved');
              }}
              className="btn-gold w-full"
            >
              Get Involved
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
