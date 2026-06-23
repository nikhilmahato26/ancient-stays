import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { STATS } from '../../data/content';

export default function Stats() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-px">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mb-10 flex justify-center"
        >
          <span className="eyebrow">Our Achievements</span>
        </motion.div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className={`group rounded-4xl p-7 text-center transition-all duration-300 sm:p-9 ${
                i === 2
                  ? 'bg-forest-deep text-white shadow-lift'
                  : 'bg-beige/60 text-charcoal ring-1 ring-charcoal/5 hover:bg-white hover:shadow-card'
              }`}
            >
              <div
                className={`font-display text-4xl font-semibold sm:text-5xl ${
                  i === 2 ? 'text-white' : 'text-forest-700'
                }`}
              >
                {s.value}
              </div>
              <p
                className={`mt-2 text-sm font-medium ${
                  i === 2 ? 'text-white/80' : 'text-charcoal-muted'
                }`}
              >
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
