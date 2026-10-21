import { Mail, Phone, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { Link, navigate } from '@/components/Router';
import { Logo } from '@/components/Logo';
import { NAV_LINKS } from '@/lib/navigation';
import { BRAND, SOCIAL_PROFILES } from '@/lib/brand';

export function Footer() {
  return (
    <footer className="bg-forest-700 text-ivory">
      <div className="container-content py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              A livestock exhibition and enterprise development initiative connecting farmers,
              young entrepreneurs, genetics, technology and markets to measurable results across Kenya.
            </p>
            <p className="mt-4 text-sm font-semibold text-gold-300">July and December editions · Six months of follow-up after each edition.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Diagnose', 'Develop', 'Demonstrate', 'Connect', 'Verify'].map((step) => <span key={step} className="rounded-full border border-ivory/15 bg-ivory/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory/80">{step}</span>)}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Programmes</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS[1].children?.map((child) => <li key={child.path}><Link to={child.path} className="text-ivory/70 transition-colors hover:text-ivory">{child.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/livestock-systems" className="text-ivory/70 hover:text-ivory">Livestock Systems</Link></li>
              <li><Link to="/youth-enterprise" className="text-ivory/70 hover:text-ivory">Youth Enterprise</Link></li>
              <li><Link to="/events" className="text-ivory/70 hover:text-ivory">Events</Link></li>
              <li><Link to="/results" className="text-ivory/70 hover:text-ivory">Results</Link></li>
              <li><Link to="/partner" className="text-ivory/70 hover:text-ivory">Partner With Us</Link></li>
              <li><Link to="/contact" className="text-ivory/70 hover:text-ivory">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-ivory/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><span>{BRAND.location}</span></li>
              <li className="flex items-start gap-2.5 text-ivory/70"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><a href={`mailto:${BRAND.email}`} className="hover:text-ivory">{BRAND.email}</a></li>
              <li className="flex items-start gap-2.5 text-ivory/70"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /><a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-ivory">{BRAND.phone}</a></li>
            </ul>
            <div className="mt-5 flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-gold-300" />
              {SOCIAL_PROFILES.map(({ label, icon: Icon, url }) => url ? <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="flex h-7 w-7 items-center justify-center rounded text-ivory/70 hover:bg-white/10 hover:text-gold-300"><Icon className="h-3.5 w-3.5" /></a> : <span key={label} title={`${label} profile URL pending`} className="flex h-7 w-7 items-center justify-center rounded text-ivory/30"><Icon className="h-3.5 w-3.5" /></span>)}
            </div>
            <button onClick={() => navigate('/get-involved')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold-200">Get involved <ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-6">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-ivory/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <p>From livestock exhibitions to lasting livestock results.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
