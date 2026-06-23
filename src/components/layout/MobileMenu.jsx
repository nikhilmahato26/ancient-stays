import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Phone, Mail, MessageCircle } from 'lucide-react';
import Logo from '../ui/Logo';
import { NAV_LINKS, SITE } from '../../data/site';

const panel = {
  hidden: { x: '100%' },
  show: { x: 0, transition: { type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { x: '100%', transition: { duration: 0.3, ease: 'easeIn' } },
};

export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            variants={panel}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col bg-ivory p-6 shadow-glass-lg lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="grid h-11 w-11 place-items-center rounded-full bg-beige text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => {
                const Cmp = link.to.startsWith('/#') ? 'a' : Link;
                const props = link.to.startsWith('/#')
                  ? { href: link.to }
                  : { to: link.to };
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <Cmp
                      {...props}
                      onClick={onClose}
                      className="block border-b border-charcoal/5 py-4 font-display text-2xl text-charcoal transition-colors hover:text-forest-700"
                    >
                      {link.label}
                    </Cmp>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-8">
              <Link to="/contact" onClick={onClose} className="btn-primary w-full">
                Book Now
              </Link>
              <a href={SITE.whatsapp} className="btn-outline w-full">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <div className="flex flex-col gap-2 pt-4 text-sm text-charcoal-muted">
                <a href={SITE.phoneHref} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-forest-600" /> {SITE.phone}
                </a>
                <a href={SITE.emailHref} className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-forest-600" /> {SITE.email}
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
