import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { stagger, fadeUp, viewport } from '../../utils/motion';
import { RESORT_COLLECTION } from '../../data/destinations';

// Pinterest-style masonry grid via CSS columns.
export default function ResortCollection() {
  return (
    <section className="section-pad bg-beige/40">
      <div className="container-px">
        <SectionHeading
          eyebrow="Curated by stay-type"
          title="The Resort Collection"
          lead="From canopy tree houses to infinity-edge pools — handpicked stays for every kind of escape."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-10 columns-2 gap-5 lg:columns-3 [&>*]:mb-5"
        >
          {RESORT_COLLECTION.map((r) => (
            <motion.article
              key={r.id}
              variants={fadeUp}
              className="group relative block break-inside-avoid overflow-hidden rounded-4xl shadow-card"
            >
              <img
                src={r.image}
                alt={r.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  r.span === 'tall' ? 'h-80 sm:h-96' : 'h-56 sm:h-64'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="text-sm text-white/75">{r.sub}</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-forest-700 opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
