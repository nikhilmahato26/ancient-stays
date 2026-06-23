import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import Logo from '../ui/Logo';
import { SITE, NAV_LINKS } from '../../data/site';

const socials = [
  { Icon: Instagram, href: SITE.social.instagram, label: 'Instagram' },
  { Icon: Facebook, href: SITE.social.facebook, label: 'Facebook' },
  { Icon: Twitter, href: SITE.social.twitter, label: 'Twitter' },
  { Icon: Youtube, href: SITE.social.youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-ivory">
      {/* WhatsApp CTA band */}
      <div className="container-px">
        <div className="relative -mb-16 overflow-hidden rounded-4xl bg-forest-deep px-7 py-10 text-white shadow-lift sm:px-12 md:flex md:items-center md:justify-between">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-forest-500/30 blur-3xl" />
          <div className="relative max-w-xl">
            <h3 className="font-display text-3xl font-semibold sm:text-4xl">
              Ready to plan your Kerala escape?
            </h3>
            <p className="mt-3 text-white/75">
              Chat with a travel designer now — no waiting, no call centres.
            </p>
          </div>
          <a
            href={SITE.whatsapp}
            className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-forest-700 transition-transform hover:-translate-y-0.5 md:mt-0"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-charcoal/5 pt-28">
        <div className="container-px grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo withTagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-charcoal-muted">
              A curated travel & staycation brand helping you discover Kerala's
              most beautiful destinations through premium, soulful stays.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/10 text-charcoal-muted transition-all hover:-translate-y-0.5 hover:border-forest-400 hover:bg-forest-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Quick Links">
            {NAV_LINKS.map((l) => (
              <FooterLink key={l.label} to={l.to} label={l.label} />
            ))}
          </FooterCol>

          <FooterCol title="Experiences">
            {['Honeymoon', 'Family Holidays', 'Staycations', 'Corporate Retreats', 'Houseboats'].map(
              (l) => (
                <FooterLink key={l} to="/packages" label={l} />
              )
            )}
          </FooterCol>

          <FooterCol title="Get in Touch">
            <ContactRow Icon={Phone} text={SITE.phone} href={SITE.phoneHref} />
            <ContactRow Icon={Mail} text={SITE.email} href={SITE.emailHref} />
            <ContactRow Icon={MapPin} text={SITE.location} />
          </FooterCol>
        </div>

        <div className="border-t border-charcoal/5">
          <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-sm text-charcoal-muted sm:flex-row">
            <p>© {new Date().getFullYear()} Ancient Stays. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/" className="hover:text-forest-700">Privacy Policy</Link>
              <Link to="/" className="hover:text-forest-700">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h4 className="font-display text-lg font-semibold text-charcoal">{title}</h4>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ to, label }) {
  const Cmp = to.startsWith('/#') ? 'a' : Link;
  const props = to.startsWith('/#') ? { href: to } : { to };
  return (
    <li>
      <Cmp
        {...props}
        className="group inline-flex items-center gap-1 text-sm text-charcoal-muted transition-colors hover:text-forest-700"
      >
        {label}
        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
      </Cmp>
    </li>
  );
}

function ContactRow({ Icon, text, href }) {
  const inner = (
    <span className="flex items-start gap-3 text-sm text-charcoal-muted">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
      {text}
    </span>
  );
  return <li>{href ? <a href={href} className="hover:text-forest-700">{inner}</a> : inner}</li>;
}
