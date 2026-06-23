import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Check, ArrowRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StaycationSection from '../components/home/StaycationSection';
import ContactForm from '../components/home/ContactForm';
import { fadeUp, stagger, viewport } from '../utils/motion';
import { formatINR } from '../utils/format';
import { PACKAGES } from '../data/packages';

export default function Packages() {
  return (
    <>
      <PageHeader
        crumb="Packages"
        title="Handcrafted holiday packages"
        subtitle="All-inclusive journeys across Kerala & Tamil Nadu — stays, experiences and the little details, sorted."
        image="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1920&q=80"
      />

      {Object.entries(PACKAGES).map(([region, items], idx) => (
        <section key={region} className={`section-pad ${idx % 2 ? 'bg-beige/40' : ''}`}>
          <div className="container-px">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="mb-10"
            >
              <span className="eyebrow">{region}</span>
              <h2 className="heading-lg mt-5">{region} Packages</h2>
            </motion.div>

            <motion.div
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((p) => (
                <motion.article
                  key={p.id}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="card-soft group flex flex-col overflow-hidden"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-700">
                      {p.days}
                    </span>
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-charcoal/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      <Star className="h-3 w-3 fill-sage text-sage" /> {p.rating}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-charcoal">
                      {p.title}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-charcoal-muted">
                          <Check className="h-4 w-4 shrink-0 text-forest-600" /> {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <div>
                        <span className="text-xs text-charcoal-muted">From</span>
                        <div className="font-display text-xl font-semibold text-forest-700">
                          {formatINR(p.price)}
                        </div>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 rounded-full bg-forest-600 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-forest-700"
                      >
                        Book Now <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      <StaycationSection />
      <ContactForm />
    </>
  );
}
