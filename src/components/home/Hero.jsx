import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  Star,
  Plane,
  Building2,
} from 'lucide-react';
import { fadeUp, stagger } from '../../utils/motion';

const TABS = [
  { id: 'staycation', label: 'Staycation', Icon: Building2 },
  { id: 'package', label: 'Package', Icon: Plane },
  { id: 'resort', label: 'Resort', Icon: Star },
];

export default function Hero() {
  const [tab, setTab] = useState('staycation');

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden pt-28 pb-16 lg:pt-32">
      {/* Background image + overlays */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80"
          alt="Munnar tea gardens, Kerala"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/55 to-transparent" />
      </motion.div>

      <div className="container-px relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left content */}
        <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="show">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Escape · Relax · Reconnect
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.04] text-white text-balance sm:text-6xl lg:text-7xl"
          >
            Discover Kerala's Hidden Paradise
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Luxury stays, curated experiences, handcrafted holidays and
            unforgettable memories — designed for the way you love to travel.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/packages" className="btn-primary">
              Explore Packages
            </Link>
            <Link to="/contact" className="btn-ghost">
              Book Your Stay
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-6 text-white/85"
          >
            <div className="flex -space-x-3">
              {[
                'photo-1438761681033-6461ffad8d80',
                'photo-1500648767791-00dcc994a43e',
                'photo-1494790108377-be9c29b29330',
              ].map((id) => (
                <img
                  key={id}
                  src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=80&q=80`}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-sage">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-white/70">Loved by 1M+ travelers</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating glass search card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass mx-auto w-full max-w-md rounded-4xl p-6 shadow-glass-lg sm:p-7"
          >
            <h3 className="font-display text-2xl font-semibold text-charcoal">
              Find the best place
            </h3>

            {/* Tabs */}
            <div className="mt-5 flex gap-1 rounded-full bg-beige/70 p-1">
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                    tab === id ? 'text-white' : 'text-charcoal-muted'
                  }`}
                >
                  {tab === id && (
                    <motion.span
                      layoutId="heroTab"
                      className="absolute inset-0 rounded-full bg-forest-600"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              <Field Icon={MapPin} label="Destination">
                <select className="w-full bg-transparent text-sm font-medium text-charcoal outline-none">
                  <option>Munnar, Kerala</option>
                  <option>Alleppey, Kerala</option>
                  <option>Varkala, Kerala</option>
                  <option>Thekkady, Kerala</option>
                </select>
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field Icon={CalendarDays} label="Check In">
                  <input
                    type="date"
                    className="w-full bg-transparent text-sm font-medium text-charcoal outline-none"
                  />
                </Field>
                <Field Icon={CalendarDays} label="Check Out">
                  <input
                    type="date"
                    className="w-full bg-transparent text-sm font-medium text-charcoal outline-none"
                  />
                </Field>
              </div>

              <Field Icon={Users} label="Guests">
                <select className="w-full bg-transparent text-sm font-medium text-charcoal outline-none">
                  <option>2 Adults</option>
                  <option>2 Adults · 1 Child</option>
                  <option>Family · 4 Guests</option>
                  <option>Group · 6+ Guests</option>
                </select>
              </Field>
            </div>

            <Link to="/contact" className="btn-dark mt-5 w-full">
              <Search className="h-4 w-4" /> Search Stays
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ Icon, label, children }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-white/80 px-4 py-3 transition-colors focus-within:border-forest-400">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-600">
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal-muted">
          {label}
        </span>
        {children}
      </span>
    </label>
  );
}
