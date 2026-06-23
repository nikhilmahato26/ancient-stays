import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import DestinationCard from '../ui/DestinationCard';
import { stagger, viewport } from '../../utils/motion';
import { DESTINATIONS, CATEGORIES } from '../../data/destinations';

export default function FeaturedDestinations() {
  const [active, setActive] = useState('All Stays');

  const filtered =
    active === 'All Stays'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === active);

  return (
    <section id="destinations" className="section-pad bg-beige/40">
      <div className="container-px">
        <SectionHeading
          eyebrow="Where to next?"
          title="Best travel destinations"
          lead="Explore the best stays in prime locations and take the next step towards your future trip."
        />

        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-forest-600 text-white shadow-leaf'
                  : 'bg-white text-charcoal-muted ring-1 ring-charcoal/5 hover:text-forest-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div
          key={active}
          variants={stagger(0.08)}
          initial="hidden"
          animate="show"
          className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((d) => (
            <DestinationCard key={d.id} d={d} />
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Link to="/destinations" className="btn-outline">
            View All Destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
