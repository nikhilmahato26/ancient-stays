import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Phone } from 'lucide-react';
import Logo from '../ui/Logo';
import MobileMenu from './MobileMenu';
import useScrolled from '../../hooks/useScrolled';
import { NAV_LINKS, SITE } from '../../data/site';

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  // Solid bar when scrolled or on inner pages; transparent over hero on home.
  const solid = scrolled || !onHome;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-charcoal/5 bg-ivory/85 py-3 shadow-soft backdrop-blur-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="container-px flex items-center justify-between">
          <Logo variant={solid ? 'dark' : 'light'} />

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavItem key={link.label} link={link} solid={solid} />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className={`hidden items-center gap-2 text-sm font-semibold transition-colors sm:flex ${
                solid ? 'text-charcoal hover:text-forest-700' : 'text-white/90 hover:text-white'
              }`}
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Link to="/contact" className="btn-primary hidden sm:inline-flex">
              Book Now
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
                solid ? 'bg-forest-600 text-white' : 'bg-white/15 text-white backdrop-blur-md'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function NavItem({ link, solid }) {
  const base =
    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300';
  const color = solid
    ? 'text-charcoal/80 hover:text-forest-700'
    : 'text-white/85 hover:text-white';

  if (link.to.startsWith('/#')) {
    return (
      <a href={link.to} className={`${base} ${color}`}>
        {link.label}
      </a>
    );
  }
  return (
    <Link to={link.to} className={`${base} ${color}`}>
      {link.label}
    </Link>
  );
}
