import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import DestinationCard from '../components/ui/DestinationCard';
import ContactForm from '../components/home/ContactForm';
import { stagger, viewport } from '../utils/motion';
import { DESTINATIONS } from '../data/destinations';

const REGIONS = ['All', 'Kerala', 'Tamil Nadu'];

export default function Destinations() {
  const [region, setRegion] = useState('All');
  const list =
    region === 'All' ? DESTINATIONS : DESTINATIONS.filter((d) => d.region === region);

  return (
    <>
      <PageHeader
        crumb="Destinations"
        title="Explore Kerala's hidden paradise"
        subtitle="From misty hill stations to palm-fringed backwaters — find the stay that calls to you."
        image="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad">
        <div className="container-px">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <p className="lead">
              <span className="font-semibold text-charcoal">{list.length}</span>{' '}
              handpicked destinations
            </p>
            <div className="flex gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                    region === r
                      ? 'bg-forest-600 text-white shadow-leaf'
                      : 'bg-white text-charcoal-muted ring-1 ring-charcoal/5 hover:text-forest-700'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={region}
            variants={stagger(0.08)}
            initial="hidden"
            animate="show"
            viewport={viewport}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((d) => (
              <DestinationCard key={d.id} d={d} />
            ))}
          </motion.div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
