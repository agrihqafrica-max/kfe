import { Mail, Phone, MapPin, ArrowRight, MessageCircle, Sprout } from 'lucide-react';
import { Link, navigate } from '@/components/Router';
import { Logo } from '@/components/Logo';
import { NAV_LINKS } from '@/lib/navigation';
import { getSocialProfiles, useSiteProfile } from '@/lib/siteProfile';

export function Footer() {
  const profile = useSiteProfile();
  const socialProfiles = getSocialProfiles(profile);

  return (
    <footer className="bg-forest-800 text-ivory">
      {/* Gold accent bar */}
      <div className="h-1.5 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300" />

      <div className="container-content py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          {/* Brand column */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65 text-pretty">
              {profile.about}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-300/20 bg-gold-300/5 px-4 py-2">
              <Sprout className="h-4 w-4 text-gold-300" />
              <span className="text-xs font-semibold text-gold-300">{profile.tagline}</span>
            </div>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Programmes</h3>
            <div className="mt-5 space-y-1">
              {NAV_LINKS[1].children?.map((child) => (
                <Link key={child.path} to={child.path} className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">
                  {child.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Explore</h3>
            <div className="mt-5 space-y-1">
              <Link to="/livestock-systems" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Livestock Systems</Link>
              <Link to="/youth-enterprise" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Youth Enterprise</Link>
              <Link to="/events" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Events</Link>
              <Link to="/results" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Results</Link>
              <Link to="/partner" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Partner With Us</Link>
              <Link to="/contact" className="block rounded-md px-2 py-1.5 text-sm text-ivory/60 transition-colors hover:bg-white/5 hover:text-gold-300 -ml-2">Contact</Link>
            </div>
          </div>

          {/* Contact + social */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Get in touch</h3>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-ivory/60"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><span>{profile.location}</span></div>
              <div className="flex items-start gap-2.5 text-ivory/60"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><a href={`mailto:${profile.email}`} className="transition-colors hover:text-gold-300">{profile.email}</a></div>
              <div className="flex items-start gap-2.5 text-ivory/60"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><a href={profile.whatsapp_url} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold-300">{profile.phone}</a></div>
            </div>

            <div className="mt-5 flex items-center gap-1.5">
              {socialProfiles.map(({ label, icon: Icon, url }) => url ? (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-ivory/60 transition-all hover:bg-gold-300 hover:text-forest-800">
                  <Icon className="h-4 w-4" />
                </a>
              ) : (
                <span key={label} title={`${label} profile URL pending`} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-ivory/25">
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>

            <button onClick={() => navigate('/get-involved')} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold-300 px-5 py-2.5 text-sm font-bold text-forest-800 transition-all hover:bg-gold-400 hover:shadow-lg active:scale-[0.98]">
              Get involved <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-ivory/10 pt-6">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-ivory/45 sm:flex-row sm:items-center">
            <p>(c) {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            <p className="hidden sm:block">From livestock exhibitions to lasting livestock results.</p>
            <div className="flex items-center gap-4">
              <Link to="/about" className="transition-colors hover:text-gold-300">About</Link>
              <Link to="/admin/login" className="font-semibold text-ivory/35 transition-colors hover:text-gold-300">Admin</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
